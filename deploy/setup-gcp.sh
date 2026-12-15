#!/usr/bin/env bash
# One-off setup of learning.nanders.app (nando-server's ADR 0023), run once by the Owner
# on their own computer, signed in to gcloud and gh as themselves. Safe to re-run: each
# step checks first. Afterwards every merge to main deploys on its own.
#
#   bash deploy/setup-gcp.sh
set -euo pipefail

PROJECT=benkyo-ferios
REGION=asia-northeast1
SERVICE=nando-learning
DOMAIN=learning.nanders.app
REPO=feriosch/nando-learning
WEB_REPO=feriosch/nando-web
RUNTIME_SA="$SERVICE@$PROJECT.iam.gserviceaccount.com"

step() { printf '\n\033[1m== %s\033[0m\n' "$*"; read -rp "Press Enter to run it (Ctrl-C to stop) "; }

step "1/6 Copy nando-web's deploy variables to $REPO"
for v in GCP_AR_REPO GCP_WIF_PROVIDER GCP_DEPLOY_SA GCP_PROJECT_ID GCP_REGION; do
  gh variable set "$v" -R "$REPO" --body "$(gh variable get "$v" -R "$WEB_REPO")"
  echo "  $v set"
done
PROVIDER="$(gh variable get GCP_WIF_PROVIDER -R "$WEB_REPO")"
DEPLOY_SA="$(gh variable get GCP_DEPLOY_SA -R "$WEB_REPO")"
POOL="${PROVIDER%/providers/*}"

step "2/6 Let GitHub runs of $REPO into the identity pool"
condition="$(gcloud iam workload-identity-pools providers describe "$PROVIDER" --format 'value(attributeCondition)')"
echo "The provider's attribute condition is now:"
echo "  ${condition:-(none)}"
if [[ "$condition" == *"$REPO"* || "$condition" != *nando-web* ]]; then
  echo "It already lets $REPO in (or names no single repo): nothing to change."
else
  echo "It names repos one by one. Type the new condition with $REPO added,"
  echo "e.g. assertion.repository in ['feriosch/nando-server', 'feriosch/nando-web', '$REPO']"
  read -rp "> " new_condition
  gcloud iam workload-identity-pools providers update-oidc "$PROVIDER" --attribute-condition "$new_condition"
fi

step "3/6 Let $REPO deploy as $DEPLOY_SA"
gcloud iam service-accounts add-iam-policy-binding "$DEPLOY_SA" --project "$PROJECT" \
  --role roles/iam.workloadIdentityUser \
  --member "principalSet://iam.googleapis.com/$POOL/attribute.repository/$REPO" --format none
echo "  done"

step "4/6 Create the runtime service account $RUNTIME_SA (no roles: nginx reads nothing)"
gcloud iam service-accounts describe "$RUNTIME_SA" --project "$PROJECT" --format none 2>/dev/null \
  || gcloud iam service-accounts create "$SERVICE" --project "$PROJECT" --display-name "nando-learning runtime"
gcloud iam service-accounts add-iam-policy-binding "$RUNTIME_SA" --project "$PROJECT" \
  --role roles/iam.serviceAccountUser --member "serviceAccount:$DEPLOY_SA" --format none
echo "  done"

step "5/6 Create the public Cloud Run service $SERVICE with Google's placeholder image"
if gcloud run services describe "$SERVICE" --project "$PROJECT" --region "$REGION" --format none 2>/dev/null; then
  echo "  $SERVICE already exists"
else
  gcloud run deploy "$SERVICE" --project "$PROJECT" --region "$REGION" \
    --image us-docker.pkg.dev/cloudrun/container/hello \
    --service-account "$RUNTIME_SA" --allow-unauthenticated
fi

step "6/6 Map $DOMAIN to $SERVICE"
gcloud beta run domain-mappings describe --domain "$DOMAIN" --project "$PROJECT" --region "$REGION" --format none 2>/dev/null \
  || gcloud beta run domain-mappings create --service "$SERVICE" --domain "$DOMAIN" --project "$PROJECT" --region "$REGION"
echo
echo "Add this DNS record at nanders.app's DNS provider (Google's certificate can take up to a day):"
gcloud beta run domain-mappings describe --domain "$DOMAIN" --project "$PROJECT" --region "$REGION" \
  --format 'table(status.resourceRecords[].name, status.resourceRecords[].type, status.resourceRecords[].rrdata)'
echo
echo "Done. Merge the PR (or run the Deploy workflow) to replace the placeholder with the site."
