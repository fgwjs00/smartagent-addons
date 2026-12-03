#!/bin/sh
set -eu

read_addon_option() {
    key="$1"
    options_path="${SA_OPTIONS_FILE:-/data/options.json}"
    python3 - "$key" "$options_path" <<'PY'
import json
import os
import sys
from pathlib import Path

key = sys.argv[1]
options_path = sys.argv[2]
try:
    options_path = Path(os.environ.get("SA_ADDON_OPTIONS_PATH") or options_path)
    data = json.loads(options_path.read_text(encoding="utf-8"))
except Exception:
    data = {}
value = data.get(key, "")
if value is None:
    value = ""
print(value)
PY
}

HA_URL="$(read_addon_option 'ha_url')"
HA_WEB_URL="$(read_addon_option 'ha_web_url')"
HA_TOKEN="$(read_addon_option 'ha_token')"
AUTH_TOKEN="$(read_addon_option 'auth_token')"
PROACTIVE_CANARY_AUTHORIZATION_SECRET="$(read_addon_option 'proactive_canary_authorization_secret')"
ADDON_PORT="$(read_addon_option 'addon_port')"
GATEWAY_UI_PORT="$(read_addon_option 'gateway_ui_port')"
HA_TIME_ZONE="$(read_addon_option 'ha_time_zone')"
LEGACY_EVENT_TIME_ZONE="$(read_addon_option 'legacy_event_time_zone')"
TRACE_COMPRESSION_ENABLED="$(read_addon_option 'trace_compression_enabled')"
TRACE_TIERING_ENABLED="$(read_addon_option 'trace_tiering_enabled')"
LOG_LEVEL="$(read_addon_option 'log_level')"
CORE_STORAGE_MODE="$(read_addon_option 'core_storage_mode')"
DATA_SYNC_ENABLED="$(read_addon_option 'data_sync_enabled')"
DATA_SYNC_CONSENT_VERSION="$(read_addon_option 'data_sync_consent_version')"
LICENSE_KEY="$(read_addon_option 'license_key')"
DEPLOY_NAME="$(read_addon_option 'deploy_name')"
DEV_SOURCE_ROOT="$(read_addon_option 'dev_source_root')"
REMOTE_ACCESS_ENABLED="$(read_addon_option 'remote_access_enabled')"
REMOTE_CLOUD_URL="$(read_addon_option 'remote_cloud_url')"
REMOTE_GATEWAY_LABEL="$(read_addon_option 'remote_gateway_label')"
LLM_DEBUG_LOG_REQUESTS="$(read_addon_option 'llm_debug_log_requests')"
LLM_DEBUG_LOG_FULL_PROMPT="$(read_addon_option 'llm_debug_log_full_prompt')"
LLM_DEBUG_LOG_MAX_CHARS="$(read_addon_option 'llm_debug_log_max_chars')"
FRIGATE_ADMIN_API_URL="$(read_addon_option 'frigate_admin_api_url')"
FRIGATE_ADMIN_AUTH_MODE="$(read_addon_option 'frigate_admin_auth_mode')"
FRIGATE_ADMIN_TLS_VERIFY="$(read_addon_option 'frigate_admin_tls_verify')"
ACTIVE_AI_MODE="$(read_addon_option 'active_ai_mode')"
ACTIVE_AI_CANARY_SPACE_IDS="$(read_addon_option 'active_ai_canary_space_ids')"
ACTIVE_AI_CANARY_DOMAINS="$(read_addon_option 'active_ai_canary_domains')"
ACTIVE_AI_CANARY_ENTITY_IDS="$(read_addon_option 'active_ai_canary_entity_ids')"
DOMAIN_REAL_EXECUTION_ENABLED="$(read_addon_option 'domain_real_execution_enabled')"
LIGHTING_CONTROLLED_EXECUTION_ENABLED="$(read_addon_option 'lighting_controlled_execution_enabled')"
PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET="$(read_addon_option 'proactive_verified_outcome_integrity_secret')"
OWNER_AUTONOMY_ENABLED="$(read_addon_option 'owner_autonomy_enabled')"
OWNER_AUTONOMY_PRINCIPAL_ID="$(read_addon_option 'owner_autonomy_principal_id')"
OWNER_AUTONOMY_ENVELOPE_ID="$(read_addon_option 'owner_autonomy_envelope_id')"
OWNER_AUTONOMY_PUBLIC_KEY="$(read_addon_option 'owner_autonomy_public_key')"
STEWARD_CHANNEL_ENABLED="$(read_addon_option 'steward_channel_enabled')"
STEWARD_HOME_QUERY_READ_GRANT="$(read_addon_option 'steward_home_query_read_grant')"
STEWARD_BASE_URL="$(read_addon_option 'steward_base_url')"
STEWARD_DEVICE_DELEGATION_ENABLED="$(read_addon_option 'steward_device_delegation_enabled')"
STEWARD_EVENTS_TOKEN="$(read_addon_option 'steward_events_token')"
STEWARD_HOUSEHOLD_ID="$(read_addon_option 'steward_household_id')"
STEWARD_CHANNEL_TIMEOUT_SECONDS="$(read_addon_option 'steward_channel_timeout_seconds')"
GOAL_SCHEDULE_CONTROLLER_ENABLED="$(read_addon_option 'goal_schedule_controller_enabled')"
GOAL_SCHEDULE_SITE_ID="$(read_addon_option 'goal_schedule_site_id')"
GOAL_SCHEDULE_INTERVAL_SECONDS="$(read_addon_option 'goal_schedule_interval_seconds')"
GOAL_SCHEDULE_RECOVERY_WINDOW_SECONDS="$(read_addon_option 'goal_schedule_recovery_window_seconds')"
GOAL_SCHEDULE_LOOKAHEAD_SECONDS="$(read_addon_option 'goal_schedule_lookahead_seconds')"
GOAL_SCHEDULE_MAX_WINDOW_DAYS="$(read_addon_option 'goal_schedule_max_window_days')"

if [ -z "${HA_URL}" ] || [ "${HA_URL}" = "null" ]; then
    HA_URL="http://supervisor/core"
fi
HA_URL="$(printf '%s' "${HA_URL}" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')"
HA_URL="${HA_URL%/}"
if [ "${HA_URL}" = "http://supervisor/core" ]; then
    HA_TOKEN="${SUPERVISOR_TOKEN:-}"
elif [ -z "${HA_TOKEN}" ] || [ "${HA_TOKEN}" = "null" ]; then
    HA_TOKEN=""
fi
if [ "${AUTH_TOKEN}" = "null" ]; then
    AUTH_TOKEN=""
fi
if [ -z "${PROACTIVE_CANARY_AUTHORIZATION_SECRET}" ] || [ "${PROACTIVE_CANARY_AUTHORIZATION_SECRET}" = "null" ]; then
    PROACTIVE_CANARY_AUTHORIZATION_SECRET="${SA_PROACTIVE_CANARY_AUTHORIZATION_SECRET:-}"
fi
if [ -n "${PROACTIVE_CANARY_AUTHORIZATION_SECRET}" ]; then
    if [ "${#PROACTIVE_CANARY_AUTHORIZATION_SECRET}" -lt 32 ]; then
        echo "proactive_canary_authorization_secret must contain at least 32 characters" >&2
        exit 1
    fi
    if [ "${PROACTIVE_CANARY_AUTHORIZATION_SECRET}" = "${AUTH_TOKEN}" ] || \
       [ "${PROACTIVE_CANARY_AUTHORIZATION_SECRET}" = "${HA_TOKEN}" ]; then
        echo "proactive_canary_authorization_secret must be independent from auth_token and ha_token" >&2
        exit 1
    fi
fi
if [ -z "${ADDON_PORT}" ] || [ "${ADDON_PORT}" = "null" ]; then
    ADDON_PORT="${SA_INTERNAL_PORT:-18099}"
fi
if [ -z "${GATEWAY_UI_PORT}" ] || [ "${GATEWAY_UI_PORT}" = "null" ]; then
    GATEWAY_UI_PORT="${SA_GATEWAY_UI_PORT:-8234}"
fi
if [ -z "${HA_TIME_ZONE}" ] || [ "${HA_TIME_ZONE}" = "null" ]; then
    HA_TIME_ZONE="${SA_HA_TIME_ZONE:-Asia/Shanghai}"
fi
if [ -z "${LOG_LEVEL}" ] || [ "${LOG_LEVEL}" = "null" ]; then
    LOG_LEVEL="${SA_LOG_LEVEL:-INFO}"
fi
LOG_LEVEL_NORMALIZED="$(printf '%s' "${LOG_LEVEL}" | tr '[:lower:]' '[:upper:]')"
case "${LOG_LEVEL_NORMALIZED}" in
    DEBUG|INFO|WARNING|ERROR|CRITICAL)
        LOG_LEVEL="${LOG_LEVEL_NORMALIZED}"
        ;;
    *)
        LOG_LEVEL="INFO"
        ;;
esac
if [ -z "${CORE_STORAGE_MODE}" ] || [ "${CORE_STORAGE_MODE}" = "null" ]; then
    CORE_STORAGE_MODE="${SA_CORE_STORAGE_MODE:-local_first}"
fi
if [ -z "${DATA_SYNC_ENABLED}" ] || [ "${DATA_SYNC_ENABLED}" = "null" ]; then
    DATA_SYNC_ENABLED="${SA_DATA_SYNC_ENABLED:-false}"
fi
if [ -z "${DATA_SYNC_CONSENT_VERSION}" ] || [ "${DATA_SYNC_CONSENT_VERSION}" = "null" ]; then
    DATA_SYNC_CONSENT_VERSION="${SA_DATA_SYNC_CONSENT_VERSION:-2026-07-v1}"
fi
if [ "${LICENSE_KEY}" = "null" ]; then
    LICENSE_KEY="${SA_LICENSE_KEY:-}"
fi
if [ "${DEPLOY_NAME}" = "null" ]; then
    DEPLOY_NAME="${SA_DEPLOY_NAME:-}"
fi
if [ "${DEV_SOURCE_ROOT}" = "null" ]; then
    DEV_SOURCE_ROOT="${SA_DEV_SOURCE_ROOT:-}"
fi
if [ -z "${REMOTE_ACCESS_ENABLED}" ] || [ "${REMOTE_ACCESS_ENABLED}" = "null" ]; then
    REMOTE_ACCESS_ENABLED="${SA_REMOTE_ACCESS_ENABLED:-false}"
fi
REMOTE_ACCESS_ENABLED_NORMALIZED="$(printf '%s' "${REMOTE_ACCESS_ENABLED}" | tr '[:upper:]' '[:lower:]')"
case "${REMOTE_ACCESS_ENABLED_NORMALIZED}" in
    1|true|yes|on)
        REMOTE_ACCESS_ENABLED="true"
        ;;
    0|false|no|off)
        REMOTE_ACCESS_ENABLED="false"
        ;;
    *)
        REMOTE_ACCESS_ENABLED="false"
        ;;
esac
if [ -z "${REMOTE_CLOUD_URL}" ] || [ "${REMOTE_CLOUD_URL}" = "null" ]; then
    REMOTE_CLOUD_URL="${SA_REMOTE_CLOUD_URL:-https://cloud.tuojiayi.com}"
fi
REMOTE_CLOUD_URL_VALIDATION="$(python3 - "${REMOTE_CLOUD_URL}" <<'PY'
import ipaddress
import sys
from urllib.parse import urlsplit

value = sys.argv[1]
valid = False
try:
    parsed = urlsplit(value)
    host = (parsed.hostname or "").rstrip(".").lower()
    port = parsed.port
    valid = (
        parsed.scheme.lower() == "https"
        and bool(host)
        and parsed.username is None
        and parsed.password is None
        and parsed.path in ("", "/")
        and not parsed.query
        and not parsed.fragment
        and host != "localhost"
        and not host.endswith(".localhost")
        and not host.endswith(".local")
    )
    if valid:
        try:
            address = ipaddress.ip_address(host)
        except ValueError:
            pass
        else:
            valid = address.is_global
except (TypeError, ValueError):
    valid = False
print("valid" if valid else "invalid")
PY
)"
if [ "${REMOTE_CLOUD_URL_VALIDATION}" != "valid" ]; then
    REMOTE_CLOUD_URL="https://cloud.tuojiayi.com"
    REMOTE_ACCESS_ENABLED="false"
fi
if [ "${REMOTE_GATEWAY_LABEL}" = "null" ]; then
    REMOTE_GATEWAY_LABEL="${SA_REMOTE_GATEWAY_LABEL:-}"
fi
if [ -z "${LLM_DEBUG_LOG_REQUESTS}" ] || [ "${LLM_DEBUG_LOG_REQUESTS}" = "null" ]; then
    LLM_DEBUG_LOG_REQUESTS="${SA_LLM_DEBUG_LOG_REQUESTS:-false}"
fi
if [ -z "${LLM_DEBUG_LOG_FULL_PROMPT}" ] || [ "${LLM_DEBUG_LOG_FULL_PROMPT}" = "null" ]; then
    LLM_DEBUG_LOG_FULL_PROMPT="${SA_LLM_DEBUG_LOG_FULL_PROMPT:-false}"
fi
if [ -z "${LLM_DEBUG_LOG_MAX_CHARS}" ] || [ "${LLM_DEBUG_LOG_MAX_CHARS}" = "null" ]; then
    LLM_DEBUG_LOG_MAX_CHARS="${SA_LLM_DEBUG_LOG_MAX_CHARS:-1000}"
fi
if [ "${FRIGATE_ADMIN_API_URL}" = "null" ]; then
    FRIGATE_ADMIN_API_URL="${SA_FRIGATE_ADMIN_API_URL:-}"
fi
if [ -z "${FRIGATE_ADMIN_AUTH_MODE}" ] || [ "${FRIGATE_ADMIN_AUTH_MODE}" = "null" ]; then
    FRIGATE_ADMIN_AUTH_MODE="${SA_FRIGATE_ADMIN_AUTH_MODE:-interactive_login}"
fi
if [ "${FRIGATE_ADMIN_AUTH_MODE}" != "interactive_login" ]; then
    FRIGATE_ADMIN_AUTH_MODE="interactive_login"
fi
if [ -z "${FRIGATE_ADMIN_TLS_VERIFY}" ] || [ "${FRIGATE_ADMIN_TLS_VERIFY}" = "null" ]; then
    FRIGATE_ADMIN_TLS_VERIFY="${SA_FRIGATE_ADMIN_TLS_VERIFY:-true}"
fi
case "$(printf '%s' "${FRIGATE_ADMIN_TLS_VERIFY}" | tr '[:upper:]' '[:lower:]')" in
    false|0|no|off)
        FRIGATE_ADMIN_TLS_VERIFY="false"
        ;;
    *)
        FRIGATE_ADMIN_TLS_VERIFY="true"
        ;;
esac
if [ -z "${ACTIVE_AI_MODE}" ] || [ "${ACTIVE_AI_MODE}" = "null" ]; then
    ACTIVE_AI_MODE="${SA_ACTIVE_AI_MODE:-shadow}"
fi
case "$(printf '%s' "${ACTIVE_AI_MODE}" | tr '[:upper:]' '[:lower:]')" in
    off|shadow|active|canary)
        ACTIVE_AI_MODE="$(printf '%s' "${ACTIVE_AI_MODE}" | tr '[:upper:]' '[:lower:]')"
        ;;
    *)
        ACTIVE_AI_MODE="shadow"
        ;;
esac
if [ -z "${ACTIVE_AI_CANARY_SPACE_IDS}" ] || [ "${ACTIVE_AI_CANARY_SPACE_IDS}" = "null" ]; then
    ACTIVE_AI_CANARY_SPACE_IDS="${SA_ACTIVE_AI_CANARY_SPACE_IDS:-}"
fi
if [ -z "${ACTIVE_AI_CANARY_DOMAINS}" ] || [ "${ACTIVE_AI_CANARY_DOMAINS}" = "null" ]; then
    ACTIVE_AI_CANARY_DOMAINS="${SA_ACTIVE_AI_CANARY_DOMAINS:-}"
fi
if [ -z "${ACTIVE_AI_CANARY_ENTITY_IDS}" ] || [ "${ACTIVE_AI_CANARY_ENTITY_IDS}" = "null" ]; then
    ACTIVE_AI_CANARY_ENTITY_IDS="${SA_ACTIVE_AI_CANARY_ENTITY_IDS:-}"
fi
if [ -z "${DOMAIN_REAL_EXECUTION_ENABLED}" ] || [ "${DOMAIN_REAL_EXECUTION_ENABLED}" = "null" ]; then
    DOMAIN_REAL_EXECUTION_ENABLED="${SA_DOMAIN_REAL_EXECUTION_ENABLED:-false}"
fi
case "$(printf '%s' "${DOMAIN_REAL_EXECUTION_ENABLED}" | tr '[:upper:]' '[:lower:]')" in
    true|1|yes|on)
        DOMAIN_REAL_EXECUTION_ENABLED="true"
        ;;
    *)
        DOMAIN_REAL_EXECUTION_ENABLED="false"
        ;;
esac
if [ -z "${LIGHTING_CONTROLLED_EXECUTION_ENABLED}" ] || [ "${LIGHTING_CONTROLLED_EXECUTION_ENABLED}" = "null" ]; then
    LIGHTING_CONTROLLED_EXECUTION_ENABLED="${SA_LIGHTING_CONTROLLED_EXECUTION_ENABLED:-false}"
fi
case "$(printf '%s' "${LIGHTING_CONTROLLED_EXECUTION_ENABLED}" | tr '[:upper:]' '[:lower:]')" in
    true|1|yes|on)
        LIGHTING_CONTROLLED_EXECUTION_ENABLED="true"
        ;;
    *)
        LIGHTING_CONTROLLED_EXECUTION_ENABLED="false"
        ;;
esac
if [ -z "${STEWARD_CHANNEL_ENABLED}" ] || [ "${STEWARD_CHANNEL_ENABLED}" = "null" ]; then
    STEWARD_CHANNEL_ENABLED="${SA_STEWARD_CHANNEL_ENABLED:-false}"
fi
case "$(printf '%s' "${STEWARD_CHANNEL_ENABLED}" | tr '[:upper:]' '[:lower:]')" in
    true)
        STEWARD_CHANNEL_ENABLED="true"
        ;;
    false)
        STEWARD_CHANNEL_ENABLED="false"
        ;;
    *)
        echo "steward_channel_enabled must be true or false" >&2
        exit 1
        ;;
esac
if [ -z "${STEWARD_BASE_URL}" ] || [ "${STEWARD_BASE_URL}" = "null" ]; then
    STEWARD_BASE_URL="${SA_STEWARD_BASE_URL:-}"
fi
if [ -z "${STEWARD_DEVICE_DELEGATION_ENABLED}" ]; then
    STEWARD_DEVICE_DELEGATION_ENABLED="${SA_STEWARD_DEVICE_DELEGATION_ENABLED:-false}"
fi
if [ -z "${STEWARD_EVENTS_TOKEN}" ] || [ "${STEWARD_EVENTS_TOKEN}" = "null" ]; then
    STEWARD_EVENTS_TOKEN="${SA_STEWARD_EVENTS_TOKEN:-}"
fi
if [ -z "${STEWARD_HOUSEHOLD_ID}" ] || [ "${STEWARD_HOUSEHOLD_ID}" = "null" ]; then
    STEWARD_HOUSEHOLD_ID="${SA_STEWARD_HOUSEHOLD_ID:-}"
fi
if [ -z "${STEWARD_HOME_QUERY_READ_GRANT}" ] || [ "${STEWARD_HOME_QUERY_READ_GRANT}" = "null" ]; then
    STEWARD_HOME_QUERY_READ_GRANT="${SA_STEWARD_HOME_QUERY_READ_GRANT:-false}"
fi
case "$(printf '%s' "${STEWARD_HOME_QUERY_READ_GRANT}" | tr '[:upper:]' '[:lower:]')" in
    true|false) ;;
    *) echo "steward_home_query_read_grant must be true or false" >&2; exit 1 ;;
esac
if [ -z "${STEWARD_CHANNEL_TIMEOUT_SECONDS}" ] || [ "${STEWARD_CHANNEL_TIMEOUT_SECONDS}" = "null" ]; then
    STEWARD_CHANNEL_TIMEOUT_SECONDS="${SA_STEWARD_CHANNEL_TIMEOUT_SECONDS:-5}"
fi
case "${STEWARD_CHANNEL_TIMEOUT_SECONDS}" in
    *[!0-9]*|'')
        echo "steward_channel_timeout_seconds must be an integer between 1 and 30" >&2
        exit 1
        ;;
esac
if [ "${STEWARD_CHANNEL_TIMEOUT_SECONDS}" -lt 1 ] || [ "${STEWARD_CHANNEL_TIMEOUT_SECONDS}" -gt 30 ]; then
    echo "steward_channel_timeout_seconds must be an integer between 1 and 30" >&2
    exit 1
fi
if [ "${STEWARD_CHANNEL_ENABLED}" = "true" ]; then
    if [ -z "${STEWARD_BASE_URL}" ] || [ -z "${STEWARD_EVENTS_TOKEN}" ] || [ -z "${STEWARD_HOUSEHOLD_ID}" ]; then
        echo "enabled steward channel requires base_url, events_token, and household_id" >&2
        exit 1
    fi
    if [ "${#STEWARD_EVENTS_TOKEN}" -lt 16 ]; then
        echo "steward_events_token must contain at least 16 characters" >&2
        exit 1
    fi
    if [ "${STEWARD_EVENTS_TOKEN}" = "${AUTH_TOKEN}" ] || \
       [ "${STEWARD_EVENTS_TOKEN}" = "${HA_TOKEN}" ]; then
        echo "steward_events_token must be purpose-specific" >&2
        exit 1
    fi
fi
if [ -z "${OWNER_AUTONOMY_ENABLED}" ] || [ "${OWNER_AUTONOMY_ENABLED}" = "null" ]; then
    OWNER_AUTONOMY_ENABLED="${SA_OWNER_AUTONOMY_ENABLED:-false}"
fi
case "$(printf '%s' "${OWNER_AUTONOMY_ENABLED}" | tr '[:upper:]' '[:lower:]')" in
    true)
        OWNER_AUTONOMY_ENABLED="true"
        ;;
    false)
        OWNER_AUTONOMY_ENABLED="false"
        ;;
    *)
        echo "owner_autonomy_enabled must be true or false" >&2
        exit 1
        ;;
esac
if [ -z "${OWNER_AUTONOMY_PRINCIPAL_ID}" ] || [ "${OWNER_AUTONOMY_PRINCIPAL_ID}" = "null" ]; then
    OWNER_AUTONOMY_PRINCIPAL_ID="${SA_OWNER_AUTONOMY_PRINCIPAL_ID:-}"
fi
if [ -z "${OWNER_AUTONOMY_ENVELOPE_ID}" ] || [ "${OWNER_AUTONOMY_ENVELOPE_ID}" = "null" ]; then
    OWNER_AUTONOMY_ENVELOPE_ID="${SA_OWNER_AUTONOMY_ENVELOPE_ID:-}"
fi
if [ -z "${OWNER_AUTONOMY_PUBLIC_KEY}" ] || [ "${OWNER_AUTONOMY_PUBLIC_KEY}" = "null" ]; then
    OWNER_AUTONOMY_PUBLIC_KEY="${SA_OWNER_AUTONOMY_PUBLIC_KEY:-}"
fi
if [ "${OWNER_AUTONOMY_ENABLED}" = "true" ]; then
    if [ -z "${OWNER_AUTONOMY_PRINCIPAL_ID}" ] || \
       [ -z "${OWNER_AUTONOMY_ENVELOPE_ID}" ] || \
       [ -z "${OWNER_AUTONOMY_PUBLIC_KEY}" ]; then
        echo "enabled owner autonomy requires principal_id, envelope_id, and Ed25519 public_key" >&2
        exit 1
    fi
fi
if [ -z "${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" ] || [ "${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" = "null" ]; then
    PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET="${SA_PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET:-}"
fi
if [ -n "${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" ]; then
    if [ "${#PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" -lt 32 ]; then
        echo "proactive_verified_outcome_integrity_secret must contain at least 32 characters" >&2
        exit 1
    fi
    if [ "${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" = "${AUTH_TOKEN}" ] || \
       [ "${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}" = "${HA_TOKEN}" ]; then
        echo "proactive_verified_outcome_integrity_secret must be purpose-specific" >&2
        exit 1
    fi
fi
case "$(printf '%s' "${GOAL_SCHEDULE_CONTROLLER_ENABLED}" | tr '[:upper:]' '[:lower:]')" in
    1|true|yes|on)
        GOAL_SCHEDULE_CONTROLLER_ENABLED="true"
        ;;
    ""|0|false|no|off|null)
        GOAL_SCHEDULE_CONTROLLER_ENABLED="false"
        ;;
    *)
        echo "[SmartAgent] goal_schedule_controller_enabled is invalid" >&2
        exit 1
        ;;
esac
if [ "${GOAL_SCHEDULE_SITE_ID}" = "null" ]; then
    GOAL_SCHEDULE_SITE_ID=""
fi
export SA_HA_URL="${HA_URL}"
export SA_HA_WEB_URL="${HA_WEB_URL:-${SA_HA_WEB_URL:-http://homeassistant:8123}}"
export SA_HA_TOKEN="${HA_TOKEN}"
export SA_AUTH_TOKEN="${AUTH_TOKEN}"
export SA_PROACTIVE_CANARY_AUTHORIZATION_SECRET="${PROACTIVE_CANARY_AUTHORIZATION_SECRET}"
export SA_INTERNAL_PORT="${ADDON_PORT}"
export SA_GATEWAY_UI_PORT="${GATEWAY_UI_PORT}"
export SA_HA_TIME_ZONE="${HA_TIME_ZONE}"
if [ "${LEGACY_EVENT_TIME_ZONE}" = "null" ]; then LEGACY_EVENT_TIME_ZONE=""; fi
export SA_LEGACY_EVENT_TIME_ZONE="${LEGACY_EVENT_TIME_ZONE}"
if [ "${TRACE_COMPRESSION_ENABLED}" = "null" ]; then TRACE_COMPRESSION_ENABLED=""; fi
if [ "${TRACE_TIERING_ENABLED}" = "null" ]; then TRACE_TIERING_ENABLED=""; fi
export SA_TRACE_COMPRESSION_ENABLED="${TRACE_COMPRESSION_ENABLED:-${SA_TRACE_COMPRESSION_ENABLED:-true}}"
export SA_TRACE_TIERING_ENABLED="${TRACE_TIERING_ENABLED:-${SA_TRACE_TIERING_ENABLED:-true}}"
export TZ="${HA_TIME_ZONE}"
export SA_LOG_LEVEL="${LOG_LEVEL}"
export SA_UI_ROOT="${SA_UI_ROOT:-/app/ui-v3}"
export SA_UI_V3_ROOT="${SA_UI_V3_ROOT:-/app/ui-v3}"
export SA_SCREEN_ROOT="${SA_SCREEN_ROOT:-/app/screen}"
export SA_CORE_STORAGE_MODE="${CORE_STORAGE_MODE}"
export SA_DATA_SYNC_ENABLED="${DATA_SYNC_ENABLED}"
export SA_DATA_SYNC_CONSENT_VERSION="${DATA_SYNC_CONSENT_VERSION}"
export SA_LICENSE_KEY="${LICENSE_KEY}"
export SA_DEPLOY_NAME="${DEPLOY_NAME}"
export SA_DEV_SOURCE_ROOT="${DEV_SOURCE_ROOT}"
export SA_REMOTE_ACCESS_ENABLED="${REMOTE_ACCESS_ENABLED}"
export SA_REMOTE_CLOUD_URL="${REMOTE_CLOUD_URL}"
export SA_REMOTE_GATEWAY_LABEL="${REMOTE_GATEWAY_LABEL}"
export SA_LLM_DEBUG_LOG_REQUESTS="${LLM_DEBUG_LOG_REQUESTS}"
export SA_LLM_DEBUG_LOG_FULL_PROMPT="${LLM_DEBUG_LOG_FULL_PROMPT}"
export SA_LLM_DEBUG_LOG_MAX_CHARS="${LLM_DEBUG_LOG_MAX_CHARS}"
export SA_FRIGATE_ADMIN_API_URL="${FRIGATE_ADMIN_API_URL}"
export SA_FRIGATE_ADMIN_AUTH_MODE="${FRIGATE_ADMIN_AUTH_MODE}"
export SA_FRIGATE_ADMIN_TLS_VERIFY="${FRIGATE_ADMIN_TLS_VERIFY}"
export SA_ACTIVE_AI_MODE="${ACTIVE_AI_MODE}"
export SA_ACTIVE_AI_CANARY_SPACE_IDS="${ACTIVE_AI_CANARY_SPACE_IDS}"
export SA_ACTIVE_AI_CANARY_DOMAINS="${ACTIVE_AI_CANARY_DOMAINS}"
export SA_ACTIVE_AI_CANARY_ENTITY_IDS="${ACTIVE_AI_CANARY_ENTITY_IDS}"
export SA_DOMAIN_REAL_EXECUTION_ENABLED="${DOMAIN_REAL_EXECUTION_ENABLED}"
export SA_LIGHTING_CONTROLLED_EXECUTION_ENABLED="${LIGHTING_CONTROLLED_EXECUTION_ENABLED}"
export SA_PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET="${PROACTIVE_VERIFIED_OUTCOME_INTEGRITY_SECRET}"
export SA_OWNER_AUTONOMY_ENABLED="${OWNER_AUTONOMY_ENABLED}"
export SA_OWNER_AUTONOMY_PRINCIPAL_ID="${OWNER_AUTONOMY_PRINCIPAL_ID}"
export SA_OWNER_AUTONOMY_ENVELOPE_ID="${OWNER_AUTONOMY_ENVELOPE_ID}"
export SA_OWNER_AUTONOMY_PUBLIC_KEY="${OWNER_AUTONOMY_PUBLIC_KEY}"
export SA_STEWARD_CHANNEL_ENABLED="${STEWARD_CHANNEL_ENABLED}"
export SA_STEWARD_HOME_QUERY_READ_GRANT="${STEWARD_HOME_QUERY_READ_GRANT}"
export SA_STEWARD_BASE_URL="${STEWARD_BASE_URL}"
export SA_STEWARD_DEVICE_DELEGATION_ENABLED="${STEWARD_DEVICE_DELEGATION_ENABLED}"
export SA_STEWARD_EVENTS_TOKEN="${STEWARD_EVENTS_TOKEN}"
export SA_STEWARD_HOUSEHOLD_ID="${STEWARD_HOUSEHOLD_ID}"
export SA_STEWARD_CHANNEL_TIMEOUT_SECONDS="${STEWARD_CHANNEL_TIMEOUT_SECONDS}"
export SA_GOAL_SCHEDULE_CONTROLLER_ENABLED="${GOAL_SCHEDULE_CONTROLLER_ENABLED}"
export SA_GOAL_SCHEDULE_SITE_ID="${GOAL_SCHEDULE_SITE_ID}"
export SA_GOAL_SCHEDULE_INTERVAL_SECONDS="${GOAL_SCHEDULE_INTERVAL_SECONDS}"
export SA_GOAL_SCHEDULE_RECOVERY_WINDOW_SECONDS="${GOAL_SCHEDULE_RECOVERY_WINDOW_SECONDS}"
export SA_GOAL_SCHEDULE_LOOKAHEAD_SECONDS="${GOAL_SCHEDULE_LOOKAHEAD_SECONDS}"
export SA_GOAL_SCHEDULE_MAX_WINDOW_DAYS="${GOAL_SCHEDULE_MAX_WINDOW_DAYS}"

APP_BOOTSTRAP="/app/api_server_bootstrap.py"
RELEASE_SEAL_FILE="${SA_RELEASE_SEAL_FILE:-/app/.release_sealed}"
if [ -f "${RELEASE_SEAL_FILE}" ]; then
    if [ -n "${DEV_SOURCE_ROOT}" ]; then
        echo "[SmartAgent] SECURITY ERROR: dev_source_root is forbidden in sealed release images" >&2
        exit 78
    fi
    echo "[SmartAgent] starting sealed Gateway/API internal=${SA_INTERNAL_PORT} ui=${SA_GATEWAY_UI_PORT} ha=${SA_HA_URL} ha_token=$( [ -n "${SA_HA_TOKEN}" ] && echo set || echo empty ) auth=$( [ -n "${SA_AUTH_TOKEN}" ] && echo set || echo local-only ) bootstrap=${APP_BOOTSTRAP}"
    exec python3 -E -s "${APP_BOOTSTRAP}"
fi
if [ -n "${DEV_SOURCE_ROOT}" ]; then
    if [ ! -f "${DEV_SOURCE_ROOT}/api_server_bootstrap.py" ] || [ ! -f "${DEV_SOURCE_ROOT}/api_server.py" ]; then
        echo "[SmartAgent] dev_source_root is set but invalid: ${DEV_SOURCE_ROOT}" >&2
        exit 78
    fi
    APP_BOOTSTRAP="${DEV_SOURCE_ROOT}/api_server_bootstrap.py"
    export PYTHONPATH="${DEV_SOURCE_ROOT}:${PYTHONPATH:-}"
    if [ -d "${DEV_SOURCE_ROOT}/ui-v3" ]; then
        export SA_UI_ROOT="${DEV_SOURCE_ROOT}/ui-v3"
        export SA_UI_V3_ROOT="${DEV_SOURCE_ROOT}/ui-v3"
    fi
    if [ -d "${DEV_SOURCE_ROOT}/screen" ]; then
        export SA_SCREEN_ROOT="${DEV_SOURCE_ROOT}/screen"
    fi
    echo "[SmartAgent] dev source enabled root=${DEV_SOURCE_ROOT}"
fi

echo "[SmartAgent] starting Gateway/API internal=${SA_INTERNAL_PORT} ui=${SA_GATEWAY_UI_PORT} ha=${SA_HA_URL} ha_token=$( [ -n "${SA_HA_TOKEN}" ] && echo set || echo empty ) auth=$( [ -n "${SA_AUTH_TOKEN}" ] && echo set || echo local-only ) bootstrap=${APP_BOOTSTRAP}"

exec python3 "${APP_BOOTSTRAP}"
