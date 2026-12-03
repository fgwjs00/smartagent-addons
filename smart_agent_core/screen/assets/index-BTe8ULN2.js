class K extends Error{constructor(e,i){const s=i&&typeof i=="object"&&!Array.isArray(i)?i:{};super(String(s.error||s.message||`Gateway request failed: ${e}`)),this.name="GatewayRequestError",this.status=e,this.payload=s}}function ei(t){return{screen_scope_forbidden:"当前屏幕会话缺少此操作权限，配对状态已保留",user_explicit_control_confirmation_session_mismatch:"本次确认不属于当前屏幕会话，请重新发起操作并确认；配对状态已保留",user_explicit_control_confirmation_credential_mismatch:"屏幕凭据已变化，本次确认已失效，请重新发起操作并确认；配对状态已保留"}[String(t||"")]||"网关拒绝本次操作，配对状态已保留"}function ti(t,e){if(Array.isArray(t==null?void 0:t.actionDescriptors))return t.actionDescriptors.find(i=>i.available===!0&&i.ui_role===e)}function ii(t,e){if(Array.isArray(t==null?void 0:t.actionDescriptors))return t.actionDescriptors.find(i=>i.available===!0&&i.service===e)}function pe(t,e,i,s={}){t.dispatchEvent(new CustomEvent("service-call",{bubbles:!0,composed:!0,detail:{domain:i.domain,service:i.service,data:{...s,entity_id:e.id}}}))}const si="smartagent.user_explicit_control_confirmation.v0.1",ni="0.1",Ve=/^uecc_[0-9a-f]{32}$/,ri=/^[0-9a-f]{64}$/;function re(t){return t&&typeof t=="object"&&!Array.isArray(t)?t:null}function oi(t){if(!t)return!1;const e=Date.parse(t);return Number.isFinite(e)}function ai(t){return`/api/v1/devices/control-confirmations/${encodeURIComponent(t)}/confirm`}function li(t,e){const i=ai(e);return t===i}function at(...t){for(const e of t){const i=String(e||"").trim();if(i)return i}return""}function ue(t){const e=String(t||"").trim().toLowerCase();return ri.test(e)?e:null}function ci(t){return`/api/v1/devices/${encodeURIComponent(t)}/control`}function di(t,e){const i=re(t.data)??{},s={};for(const[n,r]of Object.entries(i))n!=="entity_id"&&(s[n]=r);return{request_id:e,service:String(t.service||"").trim(),params:s}}function Qe(t){const e=re(t);if(!e||e.error!=="confirmation_required")return null;const i=re(e.confirmation);if(!i)return null;const s=String(i.confirm_path||"").trim(),n=String(i.claim_id||"").trim();if(!s||!n||!Ve.test(n)||!li(s,n))return null;const r=String(i.schema_version||"").trim();if(r!==si||i.required!==!0)return null;const a=ue(i.binding_digest);if(!a)return null;const l=String(i.expires_at||"").trim();if(!oi(l))return null;const c=String(i.risk_level||"").trim().toLowerCase();return c?{schemaVersion:r,claimId:n,bindingDigest:a,confirmPath:s,expiresAt:l,riskLevel:c,required:!0}:null}function we(t,e,i,s){const n=re(t),r=re(n==null?void 0:n.manual_control_receipt),o=String((r==null?void 0:r.request_id)||"").trim();if(!n||!r||!e||o!==e||String(r.receipt_version||"").trim()!==ni||r.retry_allowed!==!1||r.execution_class!=="user_explicit_control"||r.active_ai_governed!==!1)return null;const a=String(r.transaction_id||"").trim(),l=String(r.claim_id||"").trim();if(!Ve.test(a)||l!==a)return null;const c=ue(r.binding_digest),f=ue(r.execution_pair_digest),m=ue(r.receipt_digest);if(!c||!f||!m||f!==m)return null;const g=String(n.transaction_id||"").trim();if(g&&g!==a)return null;if(i!==void 0){const w=ue(i);if(!w||w!==c)return null}if(s!==void 0){const w=String(s||"").trim();if(!Ve.test(w)||w!==g||w!==a||w!==l)return null}const v=String(r.effect_status||"").trim().toLowerCase(),d=String(r.workflow_status||"").trim().toLowerCase();let p="";if(v==="verified_success"&&d==="completed"?p="verified_success":(v==="effect_unknown"&&d==="reconciliation_required"||v==="pending"&&n.effect_status==="effect_unknown"&&n.workflow_status==="reconciliation_required"&&n.retryable===!1)&&(p="effect_unknown"),!p||p==="verified_success"&&g!==a)return null;const x=re(n.state_confirmation);return{transactionId:a,claimId:l,bindingDigest:c,executionPairDigest:f,receiptDigest:m,requestId:o,effectStatus:p,reason:at(r.reason,r.reason_code,n.reason,n.error,n.error_type,x==null?void 0:x.reason),stage:at(r.stage,n.stage,d,n.workflow_status)}}async function pi(t,e={}){var r;const i=await t.text();let s={},n=!i&&t.status!==204;if(i)try{s=JSON.parse(i)}catch{n=!0,s={raw:i}}if(!t.ok){if(t.status===401&&((r=e.onUnauthorized)==null||r.call(e),e.throwAuthRequiredError))throw new Error("AUTH_REQUIRED");const o=s&&typeof s=="object"&&!Array.isArray(s)?s:{};throw new K(t.status,o)}if(e.requireJsonObjectOn2xx&&(n||s===null||typeof s!="object"||Array.isArray(s)))throw new Error("gateway_json_response_invalid");return s&&typeof s=="object"&&!Array.isArray(s)?s:{}}function lt(t){if(!(t instanceof K))return null;const e=Qe(t.payload);return e?{challenge:e,responsePayload:t.payload}:null}function ui(t){const e=String((t==null?void 0:t.confirmPath)||"").trim();if(!e)throw new Error("invalid_confirmation_path");return{path:e,body:{}}}const zt=["invalid_screen_service_call","missing_entity_id","invalid_ai_scene_id","invalid_owner_question_id","invalid_confirmation_path"],hi=["AUTH","PAIRING","401"];function Ce(t,e){return e.some(i=>t.includes(i))}function fi(t){var i;if(t instanceof K)return Qe(t.payload)?"该操作需要主人确认后才会执行":t.status===401?"授权已失效，请重新配对后再执行（未执行设备动作）":t.status===403?ei((i=t.payload)==null?void 0:i.error):t.status===400||t.status===422?"请求参数无效，未发送动作":t.status===409||t.status===423?"该操作已被网关拒绝，请核对当前设备状态":"执行结果未知，请核对设备状态；不会自动重发请求";const e=t instanceof Error?t.message:String(t||"");return Ce(e,zt)?"执行请求缺少必要字段，未发送动作":Ce(e,hi)?"授权已失效，请重新配对后再执行":"执行结果未知，请核对设备状态；不会自动重发请求"}function He(t){if(t instanceof K)return[400,401,403,404,409,422,423].includes(t.status);const e=t instanceof Error?t.message:String(t||"");return Ce(e,zt)||Ce(e,["AUTH","PAIRING"])}function ct(t){const e=String(t||"").trim().toLowerCase();return e==="制冷"||e==="cool"?"cool":e==="制热"||e==="heat"?"heat":e==="除湿"||e==="dry"?"dry":e==="送风"||e==="fan_only"?"fan_only":e==="睡眠"||e==="自动"||e==="auto"||e==="heat_cool"?"auto":"cool"}function mi(t,e,i={}){const s=String(e.entityId||t.entityId||"").trim(),n=(s.split(".")[0]||e.type||"light").toLowerCase();if(n==="light"){if(!e.on)return{domain:n,service:"turn_off",data:{entity_id:s}};const r={entity_id:s},o=(e.bri!==t.bri||!!i.forceBri)&&typeof e.bri=="number",a=(e.ct!==t.ct||!!i.forceCt)&&typeof e.ct=="number";return o&&e.dimmable!==!1&&(r.brightness_pct=Math.max(0,Math.min(100,Math.round(e.bri)))),a&&e.supportsCt!==!1&&(r.color_temp_kelvin=Math.round(e.ct)),{domain:n,service:"turn_on",data:r}}if(n==="climate"){if(!e.on)return{domain:n,service:"turn_off",data:{entity_id:s}};const r=e.mode!==t.mode||!!i.forceMode,o=(e.temp!==t.temp||!!i.forceTemp)&&typeof e.temp=="number";return r?{domain:n,service:"set_hvac_mode",data:{entity_id:s,hvac_mode:ct(e.mode)}}:o?{domain:n,service:"set_temperature",data:{entity_id:s,temperature:e.temp}}:{domain:n,service:"set_hvac_mode",data:{entity_id:s,hvac_mode:ct(e.mode)}}}if(n==="cover"){const r=(e.pos!==t.pos||!!i.forcePos)&&typeof e.pos=="number",o=typeof e.pos=="number"?Math.max(0,Math.min(100,Math.round(e.pos))):e.on?100:0;return!e.on||o<=0?{domain:n,service:"close_cover",data:{entity_id:s}}:r&&o>0&&o<100?{domain:n,service:"set_cover_position",data:{entity_id:s,position:o}}:{domain:n,service:"open_cover",data:{entity_id:s}}}return n==="lock"?{domain:n,service:e.on?"lock":"unlock",data:{entity_id:s}}:n==="vacuum"?{domain:n,service:e.on?"start":"return_to_base",data:{entity_id:s}}:{domain:n,service:e.on?"turn_on":"turn_off",data:{entity_id:s}}}function vi(t){return t==="yes"?"approve_once":t==="later"?"not_now":"reject_suggestion"}function gi(t,e){const i=String(t||"").trim();if(!i)throw new Error("invalid_ai_scene_id");const s=encodeURIComponent(i),n={id:i,request_id:e};return[{path:`/api/v1/ai-scenes/${s}/control`,body:n},{path:`/api/v1/ai_scenes/${s}/control`,body:n},{path:`/api/v1/ai-scenes/${s}/trigger`,body:{}}]}function bi(t,e){const i=String((t==null?void 0:t.id)||"").trim();if(!i)throw new Error("invalid_owner_question_id");const s=vi(e),n=encodeURIComponent(i),r={question_id:i,choice:s,answer:e},o=String((t==null?void 0:t.decisionId)||"").trim(),a=[{path:`/api/v1/owner_questions/${n}/answer`,body:r},{path:`/api/v1/owner-questions/${n}/answer`,body:r}];return o?[{path:`/api/v1/decision-log/${encodeURIComponent(o)}/proactive-response`,body:{delivery_kind:"owner_question.v1",question_id:i,choice:s}},...a]:a}function xi(t){const e=new Map;for(const i of t)if(i&&typeof i=="object"){const s=i,n=typeof s.entity_id=="string"?s.entity_id:"";n&&e.set(n,s)}return e}function yi(t){if(!t)return"failed";const e=t.status??t.effect_status??"",i=String(e).toLowerCase();return t.ok===!0||i==="succeeded"||i==="verified_success"?"succeeded":i==="executed_unverified"||i==="confirming"?"unverified":"failed"}function _i(t,e,i){if(!Array.isArray(i.action_results)){const r=i.ok!==!1,o=r?"ok":"unknown";for(const a of t)r&&(a.on=e),a.receipt=o;return r?{succeeded:t.length,failed:0,unverified:0}:{succeeded:0,failed:0,unverified:t.length}}const s=xi(i.action_results),n={succeeded:0,failed:0,unverified:0};for(const r of t){const o=yi(s.get(r.entityId||""));n[o]+=1,o==="succeeded"?(r.on=e,r.receipt="ok"):r.receipt=o==="unverified"?"unknown":null}return n}const wi=new Set(["1","true","yes","on"]),dt=new Set(["brightness","color_temp","hs","rgb","rgbw","rgbww","xy","white"]);function Pt(t){var i;const e=((i=t==null?void 0:t.attributes)==null?void 0:i.supported_color_modes)??(t==null?void 0:t.supported_color_modes);return Array.isArray(e)?e.map(s=>String(s??"").trim().toLowerCase()).filter(Boolean):typeof e=="string"&&e.trim()?e.split(",").map(s=>s.trim().toLowerCase()).filter(Boolean):[]}function Lt(t,e=""){var o,a,l;if((e||B(t==null?void 0:t.domain)||ye(t).split(".")[0]||"").toLowerCase()!=="light")return!1;const s=((o=t==null?void 0:t.attributes)==null?void 0:o.brightness)??(t==null?void 0:t.brightness)??((a=t==null?void 0:t.attributes)==null?void 0:a.brightness_pct)??(t==null?void 0:t.brightness_pct);if(typeof s=="number"&&Number.isFinite(s)||Pt(t).some(c=>dt.has(c)))return!0;const r=B((l=t==null?void 0:t.attributes)==null?void 0:l.color_mode,t==null?void 0:t.color_mode).toLowerCase();return!!(r&&dt.has(r))}function Ft(t,e=""){var n,r,o;if((e||B(t==null?void 0:t.domain)||ye(t).split(".")[0]||"").toLowerCase()!=="light")return!1;const s=((n=t==null?void 0:t.attributes)==null?void 0:n.color_temp_kelvin)??(t==null?void 0:t.color_temp_kelvin)??((r=t==null?void 0:t.attributes)==null?void 0:r.color_temp)??((o=t==null?void 0:t.attributes)==null?void 0:o.min_color_temp_kelvin);return typeof s=="number"&&Number.isFinite(s)?!0:Pt(t).includes("color_temp")}const $i=new Set(["local_space_model","local_space_model_to_ha_area_registry","ha_area_registry_bootstrap"]);function B(...t){for(const e of t){if(e==null)continue;const i=String(e).trim();if(i)return i}return""}function oe(t){return t===!0?!0:t===!1||t===null||t===void 0?!1:typeof t=="number"?t!==0:wi.has(String(t).trim().toLowerCase())}function ye(t){return B(t==null?void 0:t.entity_id,t==null?void 0:t.id)}function ki(t){return!t||typeof t!="object"||!ye(t)?!1:oe(t.managed)||oe(t.in_sa)||oe(t.in_smartagent)}function Si(t){const e=[],i=new Set;for(const s of t||[]){if(!ki(s))continue;const r=ye(s).toLowerCase();i.has(r)||(e.push(s),i.add(r))}return e}function Ot(t){const i=String(t||"").trim().toLowerCase();if(!i)return"";const s=i.replace(/[\s_-]+/g,"");if(i==="all"||i.includes("全屋")||i.includes("全部")||i.includes("whole_home"))return"all";if(i.includes("厨房")||i.includes("kitchen"))return"kitchen";const n=i.includes("客厅")||i.includes("living"),r=i.includes("餐厅")||i.includes("dining");return n&&r?"living_dining":n?"living":r?"dining":i.includes("书房")||i.includes("study")?"study":i.includes("主卧")||i.includes("卧室")||i.includes("bedroom")||i.includes("master")||s.includes("zhuwo")||s.includes("woshi")||s.includes("primarybedroom")?"bedroom":i.includes("卫生间")||i.includes("卫浴")||i.includes("bathroom")?"bathroom":i.includes("阳台")||i.includes("balcony")?"balcony":i.includes("玄关")||i.includes("entry")?"entry":i.includes("走廊")||i.includes("hallway")||i.includes("corridor")?"hallway":""}function Bt(t){const e=String(t||"").trim(),i=e.toLowerCase();if(!i)return"";const s=Ot(e);return s||i.replace(/\s+/g,"_")}function Ht(...t){const e=t.map(i=>B(i)).filter(Boolean);for(const i of e){const s=Ot(i);if(s)return s}return Bt(e[0]||"")}function Mi(t){return!t||typeof t!="object"?!1:oe(t.managed)||oe(t.in_sa)||oe(t.in_smartagent)?!0:B(t.source).split("+").map(i=>i.trim()).some(i=>$i.has(i))}function Ai(t){const e=new Map;for(const i of t||[]){if(!Mi(i))continue;const s=B(i.name,i.room,i.room_name,i.area,i.area_name,i.space,i.space_name,i.id),n=Ht(s,i.room,i.room_name,i.area,i.area_name,i.space,i.space_name,i.id,i.room_id,i.space_id,i.area_id);!n||n==="all"||e.set(n,{id:n,name:s||n})}return Array.from(e.values())}function pt(t,e){if(Array.isArray(t))return t;for(const i of[e,"items","data","rows","result"]){const s=t==null?void 0:t[i];if(Array.isArray(s))return s}return[]}class ne{constructor(){this._devices=[],this._feeds={ai:"loading",energy:"loading",frigate:"loading",observedAt:""},this._refreshGeneration=0,this._aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],voiceStatus:"idle",voiceReply:"",lastStt:""},this._energyStats=[],this._frigateEvents=[],this._criticalFrigateEvent=null,this._rooms=[{id:"all",name:"全部"}],this._managedDevicesInfo=new Map,this._listeners=[],this._authorizationFailureListeners=[],this._backgroundPollTimer=null,this._backgroundPollPaused=!1,this._onVisibilityChange=()=>{typeof document>"u"||(document.visibilityState==="hidden"?this._stopBackgroundPollTimer():this._backgroundPollPaused||(this._startBackgroundPollTimer(),this._refreshManagedDevicesInBackground()))},typeof document<"u"&&document.addEventListener("visibilitychange",this._onVisibilityChange)}pauseBackgroundPolling(){this._backgroundPollPaused=!0,this._stopBackgroundPollTimer()}resumeBackgroundPolling(){this._backgroundPollPaused=!1,(typeof document>"u"||document.visibilityState!=="hidden")&&this._startBackgroundPollTimer()}_startBackgroundPollTimer(){this._backgroundPollTimer!==null||this._backgroundPollPaused||(this._backgroundPollTimer=setInterval(()=>{typeof document<"u"&&document.visibilityState==="hidden"||this._refreshManagedDevicesInBackground()},3e4))}_stopBackgroundPollTimer(){this._backgroundPollTimer!==null&&(clearInterval(this._backgroundPollTimer),this._backgroundPollTimer=null)}async refreshManagedDevices(){const e=++this._refreshGeneration,i=localStorage.getItem("screen_token");if(!i)return!1;try{const s="/api/v1/devices",[n,r,o]=await Promise.allSettled([this._fetchGatewayJson(`${s}?scope=managed`),this._fetchGatewayJson("/api/v1/rooms"),this._fetchGatewayJson("/api/v1/screen/status")]);if(e!==this._refreshGeneration||i!==localStorage.getItem("screen_token")||(this._requireReadAuthorization([n,r,o]),this._applyStatusResult(o),this._notifyListeners(),n.status==="rejected"&&console.warn("[StateManager] Failed to fetch managed devices",n.reason),r.status==="rejected"&&console.warn("[StateManager] Failed to fetch rooms",r.reason),n.status==="rejected"&&r.status==="rejected"))return!1;const a=n.status==="fulfilled"?pt(n.value,"devices"):[],l=r.status==="fulfilled"?pt(r.value,"rooms"):[],c=Si(a);n.status==="fulfilled"&&(this._managedDevicesInfo=this._buildManagedDeviceInfo(c));const f=new Map(Ai(l).map(v=>[v.id,v]));(n.status==="fulfilled"?c:Array.from(this._managedDevicesInfo.values())).forEach(v=>{const d=this._deviceRoom(v),p=this._deviceRoomId(v,d);d&&p&&f.set(p,{id:p,name:d})}),this._rooms=[{id:"all",name:"全部"},...Array.from(f.values())];let g=!1;return c.some(v=>this._gatewayRowHasRuntimeState(v))?g=this._processGatewayDeviceRows(c):n.status==="fulfilled"&&c.length===0&&(this._devices=[],g=!0),g&&this._notifyListeners(),!0}catch(s){if(this._isGatewayAuthorizationError(s))throw this._notifyAuthorizationRequired(),s;if(this._isGatewayScopeError(s))throw s;return console.warn("[StateManager] Failed to fetch managed devices",s),!1}}_requireReadAuthorization(e){if(e.some(i=>i.status==="rejected"&&this._isGatewayAuthorizationError(i.reason)))throw new Error("AUTH_REQUIRED");if(e.some(i=>i.status==="rejected"&&this._isGatewayScopeError(i.reason)))throw new Error("SCREEN_SCOPE_FORBIDDEN")}_applyStatusResult(e){if(e.status==="fulfilled")try{this._applyScreenStatus(e.value)}catch(i){console.warn("[StateManager] Invalid screen status response",i),this._markFeedsStale()}else this._markFeedsStale()}_markFeedsStale(){this._criticalFrigateEvent=null;const e=this._feeds.observedAt?"stale":"unavailable";this._feeds={...this._feeds,ai:e,energy:e,frigate:e}}_applyScreenStatus(e){const i=new Set(["ready","empty","disabled","unavailable"]);if((e==null?void 0:e.schema_version)!=="smartagent.screen_status.v1"||!["ai","energy","frigate"].every(s=>{var n;return i.has((n=e[s])==null?void 0:n.status)})||!Array.isArray(e.energy.data)||!Array.isArray(e.frigate.data)||!e.ai.data||typeof e.ai.data!="object")throw new Error("Invalid screen status");this._aiState={...e.ai.data},this._energyStats=[...e.energy.data],this._frigateEvents=[...e.frigate.data],this._criticalFrigateEvent=e.critical_frigate_event||null,this._feeds={ai:e.ai.status,energy:e.energy.status,frigate:e.frigate.status,observedAt:e.observed_at}}_isGatewayAuthorizationError(e){return e instanceof Error&&e.message==="AUTH_REQUIRED"}_isGatewayScopeError(e){return e instanceof Error&&e.message==="SCREEN_SCOPE_FORBIDDEN"}_notifyAuthorizationRequired(){for(const e of this._authorizationFailureListeners)e()}_refreshManagedDevicesInBackground(){this.refreshManagedDevices().catch(e=>{this._isGatewayAuthorizationError(e)||console.warn("[StateManager] Background device refresh failed",e)})}_gatewayHeaders(){const e=localStorage.getItem("screen_token")||"",i={Accept:"application/json"};return e&&(i.Authorization=`Bearer ${e}`),i}async _fetchGatewayJson(e){const i=await fetch(e,{headers:this._gatewayHeaders(),signal:AbortSignal.timeout(12e3)});if(!i.ok)throw i.status===401?new Error("AUTH_REQUIRED"):i.status===403?new Error("SCREEN_SCOPE_FORBIDDEN"):new Error(`Gateway request failed: ${e} ${i.status}`);return i.json()}_buildManagedDeviceInfo(e){const i=new Map;for(const s of e){const n=this._deviceEntityId(s);if(!n)continue;const r=this._deviceRoom(s);i.set(n.toLowerCase(),{name:this._deviceName(s,n),room:r,roomId:this._deviceRoomId(s,r),actionDescriptors:Array.isArray(s==null?void 0:s.action_descriptors)?s.action_descriptors.filter(o=>o&&typeof o=="object"):[]})}return i}_processGatewayDeviceRows(e){const i=[];for(const s of e){const n=this._deviceEntityId(s);if(!n)continue;const r=s!=null&&s.attributes&&typeof s.attributes=="object"?s.attributes:{},o=B(s==null?void 0:s.domain,n.split(".")[0],s==null?void 0:s.type),a=this._deviceRoom(s),l=this._deviceRoomId(s,a),c=B(s==null?void 0:s.state,r.state,"unknown");i.push({id:n,type:this._mapDomainToType(o),name:this._deviceName(s,n),room:a,roomId:l,state:c,brightness:this._deviceBrightness(s,r),temperature:(s==null?void 0:s.temperature)||r.temperature||r.current_temperature,humidity:(s==null?void 0:s.humidity)||r.humidity,icon:B(s==null?void 0:s.icon,r.icon),attributes:r,actionDescriptors:Array.isArray(s==null?void 0:s.action_descriptors)?s.action_descriptors.filter(f=>f&&typeof f=="object"&&f.available===!0):[]})}return i.length===0?!1:(this._devices=i,!0)}_gatewayRowHasRuntimeState(e){var i;return!!B(e==null?void 0:e.state,(i=e==null?void 0:e.attributes)==null?void 0:i.state)}_deviceBrightness(e,i){const s=(e==null?void 0:e.brightness_pct)??(e==null?void 0:e.brightness)??(i==null?void 0:i.brightness_pct)??(i==null?void 0:i.brightness);if(s==null||s==="")return;const n=Number(s);if(Number.isFinite(n))return n>100?Math.round(n/255*100):Math.round(n)}_deviceEntityId(e){return ye(e)}_deviceName(e,i){var s;return B(e==null?void 0:e.name,e==null?void 0:e.friendly_name,(s=e==null?void 0:e.attributes)==null?void 0:s.friendly_name,i)}_deviceRoom(e){return B(e==null?void 0:e.room,e==null?void 0:e.area)}_deviceRoomId(e,i=""){return Ht(i,e==null?void 0:e.space_id,e==null?void 0:e.room,e==null?void 0:e.area)}static getInstance(){return ne.instance||(ne.instance=new ne),ne.instance}subscribe(e){return this._listeners.push(e),this._backgroundPollPaused||((typeof document>"u"||document.visibilityState!=="hidden")&&this._startBackgroundPollTimer(),this._refreshManagedDevicesInBackground()),(this._devices.length>0||this._aiState.lastAction)&&e(this._devices,this._aiState,this._energyStats,this._frigateEvents,this._rooms,this._criticalFrigateEvent,this._feeds),()=>{this._listeners=this._listeners.filter(i=>i!==e),this._listeners.length===0&&this._stopBackgroundPollTimer()}}subscribeAuthorizationRequired(e){return this._authorizationFailureListeners.push(e),()=>{this._authorizationFailureListeners=this._authorizationFailureListeners.filter(i=>i!==e)}}processSnapshotFrigateEvents(e){const i=e["sensor.smart_agent_status"];i&&(i.attributes.frigate_events&&(this._frigateEvents=i.attributes.frigate_events),this._criticalFrigateEvent=i.attributes.critical_frigate_event||null)}processSnapshotEnergyStats(e){const i=e["sensor.smart_agent_config"];if(i&&i.attributes.energy_stats){const s=i.attributes.energy_stats;Array.isArray(s)?this._energyStats=[...s]:typeof s=="object"&&(this._energyStats=Object.values(s))}}processSnapshotAIState(e){const i=e["sensor.smart_agent_status"],s=e["text.smart_agent_last_action"];if(i){this._aiState.status=i.state;const n=i.attributes.action_history;Array.isArray(n)&&(this._aiState.actionHistory=[...n]),this._aiState.lastCorrection=i.attributes.last_correction||"",this._aiState.recentAiActions=i.attributes.recent_ai_actions||[],this._aiState.voiceStatus=i.attributes.voice_status||"idle",this._aiState.voiceReply=i.attributes.voice_reply||"",this._aiState.lastStt=i.attributes.last_stt||""}s&&s.state!==this._aiState.lastAction&&(this._aiState.lastAction=s.state,s.state&&s.state!=="unknown"&&(this._aiState.actionHistory=[s.state,...this._aiState.actionHistory.filter(n=>n!==s.state)].slice(0,5)))}processLegacySnapshot(e){const i=e["sensor.smart_agent_config"];if(i&&i.attributes.device_count!==void 0){const n=this._last_count||0;i.attributes.device_count!==n&&(this._last_count=i.attributes.device_count,this._refreshManagedDevicesInBackground())}const s=[];for(const[n,r]of Object.entries(e)){const o=this._managedDevicesInfo.get(n.toLowerCase());if(!o)continue;const a=n.split(".")[0],l=o.room||this._guessRoom(n,r),c=o.roomId||this._mapRoomToId(l);s.push({id:n,type:this._mapDomainToType(a),name:o.name||r.attributes.friendly_name||n,room:l,roomId:c,state:r.state,brightness:r.attributes.brightness?Math.round(r.attributes.brightness/255*100):void 0,temperature:r.attributes.temperature||r.attributes.current_temperature,humidity:r.attributes.humidity,icon:r.attributes.icon,attributes:r.attributes,actionDescriptors:o.actionDescriptors.filter(f=>f.available===!0)})}this._devices=s}_mapRoomToId(e){return Bt(e)}_mapDomainToType(e){return e==="binary_sensor"?"sensor":e}_guessRoom(e,i){const s=(i.attributes.friendly_name||"").toLowerCase(),n=e.toLowerCase();return s.includes("客厅")||n.includes("living")?"客厅":s.includes("厨房")||n.includes("kitchen")?"厨房":s.includes("书房")||n.includes("study")?"书房":s.includes("卧室")||n.includes("bedroom")?"卧室":"未分类"}_notifyListeners(){this._listeners.forEach(e=>e(this._devices,this._aiState,this._energyStats,this._frigateEvents,this._rooms,this._criticalFrigateEvent,this._feeds))}getDevices(){return this._devices}getAuthToken(){return typeof localStorage>"u"?"":localStorage.getItem("screen_token")||""}getGatewayUrl(){var i,s;if(typeof localStorage>"u")return"";let e=(localStorage.getItem("sa_gateway_base")||"").trim();return!e||typeof window<"u"&&((s=(i=window.location)==null?void 0:i.origin)!=null&&s.includes(":5173"))?"":(!e.startsWith("http://")&&!e.startsWith("https://")&&(e=`http://${e}`),e.endsWith("/")?e.slice(0,-1):e)}setGatewayUrl(e){if(typeof localStorage>"u")return;const i=String(e||"").trim();i?localStorage.setItem("sa_gateway_base",i):localStorage.removeItem("sa_gateway_base")}refreshDevicesNow(){return this.refreshManagedDevices()}connect(){return this.resumeBackgroundPolling(),this.refreshManagedDevices()}}const L=ne.getInstance();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Me=globalThis,Je=Me.ShadowRoot&&(Me.ShadyCSS===void 0||Me.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ze=Symbol(),ut=new WeakMap;let Nt=class{constructor(e,i,s){if(this._$cssResult$=!0,s!==Ze)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=i}get styleSheet(){let e=this.o;const i=this.t;if(Je&&e===void 0){const s=i!==void 0&&i.length===1;s&&(e=ut.get(i)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&ut.set(i,e))}return e}toString(){return this.cssText}};const Ci=t=>new Nt(typeof t=="string"?t:t+"",void 0,Ze),U=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((s,n,r)=>s+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[r+1],t[0]);return new Nt(i,t,Ze)},Ei=(t,e)=>{if(Je)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const s=document.createElement("style"),n=Me.litNonce;n!==void 0&&s.setAttribute("nonce",n),s.textContent=i.cssText,t.appendChild(s)}},ht=Je?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const s of e.cssRules)i+=s.cssText;return Ci(i)})(t):t;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Ti,defineProperty:Ri,getOwnPropertyDescriptor:Di,getOwnPropertyNames:Ii,getOwnPropertySymbols:zi,getPrototypeOf:Pi}=Object,W=globalThis,ft=W.trustedTypes,Li=ft?ft.emptyScript:"",Ne=W.reactiveElementPolyfillSupport,fe=(t,e)=>t,Ee={toAttribute(t,e){switch(e){case Boolean:t=t?Li:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},Xe=(t,e)=>!Ti(t,e),mt={attribute:!0,type:String,converter:Ee,reflect:!1,useDefault:!1,hasChanged:Xe};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),W.litPropertyMetadata??(W.litPropertyMetadata=new WeakMap);let se=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??(this.l=[])).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,i=mt){if(i.state&&(i.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((i=Object.create(i)).wrapped=!0),this.elementProperties.set(e,i),!i.noAccessor){const s=Symbol(),n=this.getPropertyDescriptor(e,s,i);n!==void 0&&Ri(this.prototype,e,n)}}static getPropertyDescriptor(e,i,s){const{get:n,set:r}=Di(this.prototype,e)??{get(){return this[i]},set(o){this[i]=o}};return{get:n,set(o){const a=n==null?void 0:n.call(this);r==null||r.call(this,o),this.requestUpdate(e,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??mt}static _$Ei(){if(this.hasOwnProperty(fe("elementProperties")))return;const e=Pi(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fe("properties"))){const i=this.properties,s=[...Ii(i),...zi(i)];for(const n of s)this.createProperty(n,i[n])}const e=this[Symbol.metadata];if(e!==null){const i=litPropertyMetadata.get(e);if(i!==void 0)for(const[s,n]of i)this.elementProperties.set(s,n)}this._$Eh=new Map;for(const[i,s]of this.elementProperties){const n=this._$Eu(i,s);n!==void 0&&this._$Eh.set(n,i)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const i=[];if(Array.isArray(e)){const s=new Set(e.flat(1/0).reverse());for(const n of s)i.unshift(ht(n))}else e!==void 0&&i.push(ht(e));return i}static _$Eu(e,i){const s=i.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var e;this._$ES=new Promise(i=>this.enableUpdating=i),this._$AL=new Map,this._$E_(),this.requestUpdate(),(e=this.constructor.l)==null||e.forEach(i=>i(this))}addController(e){var i;(this._$EO??(this._$EO=new Set)).add(e),this.renderRoot!==void 0&&this.isConnected&&((i=e.hostConnected)==null||i.call(e))}removeController(e){var i;(i=this._$EO)==null||i.delete(e)}_$E_(){const e=new Map,i=this.constructor.elementProperties;for(const s of i.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ei(e,this.constructor.elementStyles),e}connectedCallback(){var e;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$EO)==null||e.forEach(i=>{var s;return(s=i.hostConnected)==null?void 0:s.call(i)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$EO)==null||e.forEach(i=>{var s;return(s=i.hostDisconnected)==null?void 0:s.call(i)})}attributeChangedCallback(e,i,s){this._$AK(e,s)}_$ET(e,i){var r;const s=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,s);if(n!==void 0&&s.reflect===!0){const o=(((r=s.converter)==null?void 0:r.toAttribute)!==void 0?s.converter:Ee).toAttribute(i,s.type);this._$Em=e,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,i){var r,o;const s=this.constructor,n=s._$Eh.get(e);if(n!==void 0&&this._$Em!==n){const a=s.getPropertyOptions(n),l=typeof a.converter=="function"?{fromAttribute:a.converter}:((r=a.converter)==null?void 0:r.fromAttribute)!==void 0?a.converter:Ee;this._$Em=n;const c=l.fromAttribute(i,a.type);this[n]=c??((o=this._$Ej)==null?void 0:o.get(n))??c,this._$Em=null}}requestUpdate(e,i,s,n=!1,r){var o;if(e!==void 0){const a=this.constructor;if(n===!1&&(r=this[e]),s??(s=a.getPropertyOptions(e)),!((s.hasChanged??Xe)(r,i)||s.useDefault&&s.reflect&&r===((o=this._$Ej)==null?void 0:o.get(e))&&!this.hasAttribute(a._$Eu(e,s))))return;this.C(e,i,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,i,{useDefault:s,reflect:n,wrapped:r},o){s&&!(this._$Ej??(this._$Ej=new Map)).has(e)&&(this._$Ej.set(e,o??i??this[e]),r!==!0||o!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(i=void 0),this._$AL.set(e,i)),n===!0&&this._$Em!==e&&(this._$Eq??(this._$Eq=new Set)).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(i){Promise.reject(i)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var s;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[r,o]of n){const{wrapped:a}=o,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,o,l)}}let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),(s=this._$EO)==null||s.forEach(n=>{var r;return(r=n.hostUpdate)==null?void 0:r.call(n)}),this.update(i)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(i)}willUpdate(e){}_$AE(e){var i;(i=this._$EO)==null||i.forEach(s=>{var n;return(n=s.hostUpdated)==null?void 0:n.call(s)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&(this._$Eq=this._$Eq.forEach(i=>this._$ET(i,this[i]))),this._$EM()}updated(e){}firstUpdated(e){}};se.elementStyles=[],se.shadowRootOptions={mode:"open"},se[fe("elementProperties")]=new Map,se[fe("finalized")]=new Map,Ne==null||Ne({ReactiveElement:se}),(W.reactiveElementVersions??(W.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const me=globalThis,vt=t=>t,Te=me.trustedTypes,gt=Te?Te.createPolicy("lit-html",{createHTML:t=>t}):void 0,qt="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,jt="?"+V,Fi=`<${jt}>`,ee=document,ge=()=>ee.createComment(""),be=t=>t===null||typeof t!="object"&&typeof t!="function",Ke=Array.isArray,Oi=t=>Ke(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",qe=`[ 	
\f\r]`,de=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,bt=/-->/g,xt=/>/g,Z=RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),yt=/'/g,_t=/"/g,Gt=/^(?:script|style|textarea|title)$/i,Bi=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),h=Bi(1),te=Symbol.for("lit-noChange"),$=Symbol.for("lit-nothing"),wt=new WeakMap,X=ee.createTreeWalker(ee,129);function Ut(t,e){if(!Ke(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return gt!==void 0?gt.createHTML(e):e}const Hi=(t,e)=>{const i=t.length-1,s=[];let n,r=e===2?"<svg>":e===3?"<math>":"",o=de;for(let a=0;a<i;a++){const l=t[a];let c,f,m=-1,g=0;for(;g<l.length&&(o.lastIndex=g,f=o.exec(l),f!==null);)g=o.lastIndex,o===de?f[1]==="!--"?o=bt:f[1]!==void 0?o=xt:f[2]!==void 0?(Gt.test(f[2])&&(n=RegExp("</"+f[2],"g")),o=Z):f[3]!==void 0&&(o=Z):o===Z?f[0]===">"?(o=n??de,m=-1):f[1]===void 0?m=-2:(m=o.lastIndex-f[2].length,c=f[1],o=f[3]===void 0?Z:f[3]==='"'?_t:yt):o===_t||o===yt?o=Z:o===bt||o===xt?o=de:(o=Z,n=void 0);const v=o===Z&&t[a+1].startsWith("/>")?" ":"";r+=o===de?l+Fi:m>=0?(s.push(c),l.slice(0,m)+qt+l.slice(m)+V+v):l+V+(m===-2?a:v)}return[Ut(t,r+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]};class xe{constructor({strings:e,_$litType$:i},s){let n;this.parts=[];let r=0,o=0;const a=e.length-1,l=this.parts,[c,f]=Hi(e,i);if(this.el=xe.createElement(c,s),X.currentNode=this.el.content,i===2||i===3){const m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(n=X.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(const m of n.getAttributeNames())if(m.endsWith(qt)){const g=f[o++],v=n.getAttribute(m).split(V),d=/([.?@])?(.*)/.exec(g);l.push({type:1,index:r,name:d[2],strings:v,ctor:d[1]==="."?qi:d[1]==="?"?ji:d[1]==="@"?Gi:Le}),n.removeAttribute(m)}else m.startsWith(V)&&(l.push({type:6,index:r}),n.removeAttribute(m));if(Gt.test(n.tagName)){const m=n.textContent.split(V),g=m.length-1;if(g>0){n.textContent=Te?Te.emptyScript:"";for(let v=0;v<g;v++)n.append(m[v],ge()),X.nextNode(),l.push({type:2,index:++r});n.append(m[g],ge())}}}else if(n.nodeType===8)if(n.data===jt)l.push({type:2,index:r});else{let m=-1;for(;(m=n.data.indexOf(V,m+1))!==-1;)l.push({type:7,index:r}),m+=V.length-1}r++}}static createElement(e,i){const s=ee.createElement("template");return s.innerHTML=e,s}}function ae(t,e,i=t,s){var o,a;if(e===te)return e;let n=s!==void 0?(o=i._$Co)==null?void 0:o[s]:i._$Cl;const r=be(e)?void 0:e._$litDirective$;return(n==null?void 0:n.constructor)!==r&&((a=n==null?void 0:n._$AO)==null||a.call(n,!1),r===void 0?n=void 0:(n=new r(t),n._$AT(t,i,s)),s!==void 0?(i._$Co??(i._$Co=[]))[s]=n:i._$Cl=n),n!==void 0&&(e=ae(t,n._$AS(t,e.values),n,s)),e}class Ni{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:i},parts:s}=this._$AD,n=((e==null?void 0:e.creationScope)??ee).importNode(i,!0);X.currentNode=n;let r=X.nextNode(),o=0,a=0,l=s[0];for(;l!==void 0;){if(o===l.index){let c;l.type===2?c=new _e(r,r.nextSibling,this,e):l.type===1?c=new l.ctor(r,l.name,l.strings,this,e):l.type===6&&(c=new Ui(r,this,e)),this._$AV.push(c),l=s[++a]}o!==(l==null?void 0:l.index)&&(r=X.nextNode(),o++)}return X.currentNode=ee,n}p(e){let i=0;for(const s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,i),i+=s.strings.length-2):s._$AI(e[i])),i++}}class _e{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,i,s,n){this.type=2,this._$AH=$,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=s,this.options=n,this._$Cv=(n==null?void 0:n.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=ae(this,e,i),be(e)?e===$||e==null||e===""?(this._$AH!==$&&this._$AR(),this._$AH=$):e!==this._$AH&&e!==te&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Oi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==$&&be(this._$AH)?this._$AA.nextSibling.data=e:this.T(ee.createTextNode(e)),this._$AH=e}$(e){var r;const{values:i,_$litType$:s}=e,n=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=xe.createElement(Ut(s.h,s.h[0]),this.options)),s);if(((r=this._$AH)==null?void 0:r._$AD)===n)this._$AH.p(i);else{const o=new Ni(n,this),a=o.u(this.options);o.p(i),this.T(a),this._$AH=o}}_$AC(e){let i=wt.get(e.strings);return i===void 0&&wt.set(e.strings,i=new xe(e)),i}k(e){Ke(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,n=0;for(const r of e)n===i.length?i.push(s=new _e(this.O(ge()),this.O(ge()),this,this.options)):s=i[n],s._$AI(r),n++;n<i.length&&(this._$AR(s&&s._$AB.nextSibling,n),i.length=n)}_$AR(e=this._$AA.nextSibling,i){var s;for((s=this._$AP)==null?void 0:s.call(this,!1,!0,i);e!==this._$AB;){const n=vt(e).nextSibling;vt(e).remove(),e=n}}setConnected(e){var i;this._$AM===void 0&&(this._$Cv=e,(i=this._$AP)==null||i.call(this,e))}}class Le{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,s,n,r){this.type=1,this._$AH=$,this._$AN=void 0,this.element=e,this.name=i,this._$AM=n,this.options=r,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=$}_$AI(e,i=this,s,n){const r=this.strings;let o=!1;if(r===void 0)e=ae(this,e,i,0),o=!be(e)||e!==this._$AH&&e!==te,o&&(this._$AH=e);else{const a=e;let l,c;for(e=r[0],l=0;l<r.length-1;l++)c=ae(this,a[s+l],i,l),c===te&&(c=this._$AH[l]),o||(o=!be(c)||c!==this._$AH[l]),c===$?e=$:e!==$&&(e+=(c??"")+r[l+1]),this._$AH[l]=c}o&&!n&&this.j(e)}j(e){e===$?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class qi extends Le{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===$?void 0:e}}class ji extends Le{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==$)}}class Gi extends Le{constructor(e,i,s,n,r){super(e,i,s,n,r),this.type=5}_$AI(e,i=this){if((e=ae(this,e,i,0)??$)===te)return;const s=this._$AH,n=e===$&&s!==$||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,r=e!==$&&(s===$||n);n&&this.element.removeEventListener(this.name,this,s),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var i;typeof this._$AH=="function"?this._$AH.call(((i=this.options)==null?void 0:i.host)??this.element,e):this._$AH.handleEvent(e)}}class Ui{constructor(e,i,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){ae(this,e)}}const je=me.litHtmlPolyfillSupport;je==null||je(xe,_e),(me.litHtmlVersions??(me.litHtmlVersions=[])).push("3.3.2");const Vi=(t,e,i)=>{const s=(i==null?void 0:i.renderBefore)??e;let n=s._$litPart$;if(n===void 0){const r=(i==null?void 0:i.renderBefore)??null;s._$litPart$=n=new _e(e.insertBefore(ge(),r),r,void 0,i??{})}return n._$AI(t),n};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Y=globalThis;let q=class extends se{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var i;const e=super.createRenderRoot();return(i=this.renderOptions).renderBefore??(i.renderBefore=e.firstChild),e}update(e){const i=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Vi(i,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)==null||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)==null||e.setConnected(!1)}render(){return te}};var It;q._$litElement$=!0,q.finalized=!0,(It=Y.litElementHydrateSupport)==null||It.call(Y,{LitElement:q});const Ge=Y.litElementPolyfillSupport;Ge==null||Ge({LitElement:q});(Y.litElementVersions??(Y.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Q=t=>(e,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wi={attribute:!0,type:String,converter:Ee,reflect:!1,hasChanged:Xe},Qi=(t=Wi,e,i)=>{const{kind:s,metadata:n}=i;let r=globalThis.litPropertyMetadata.get(n);if(r===void 0&&globalThis.litPropertyMetadata.set(n,r=new Map),s==="setter"&&((t=Object.create(t)).wrapped=!0),r.set(i.name,t),s==="accessor"){const{name:o}=i;return{set(a){const l=e.get.call(this);e.set.call(this,a),this.requestUpdate(o,l,t,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,t,a),a}}}if(s==="setter"){const{name:o}=i;return function(a){const l=this[o];e.call(this,a),this.requestUpdate(o,l,t,!0,a)}}throw Error("Unsupported decorator location: "+s)};function j(t){return(e,i)=>typeof i=="object"?Qi(t,e,i):((s,n,r)=>{const o=n.hasOwnProperty(r);return n.constructor.createProperty(r,s),o?Object.getOwnPropertyDescriptor(n,r):void 0})(t,e,i)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function y(t){return j({...t,state:!0,attribute:!1})}const J=U`
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
    }
  }

  @media (prefers-contrast: more) {
    :host {
      --t-card: rgba(8, 11, 18, 0.96);
      --t-card-border: rgba(248, 250, 252, 0.42);
      --t-card-hover: rgba(8, 11, 18, 1);
      --t-sidebar: rgba(8, 11, 18, 0.98);
      --t-topbar: rgba(8, 11, 18, 0.98);
      --t-voicebar: rgba(8, 11, 18, 0.98);
      --t-text-sec: rgba(248, 250, 252, 0.78);
      --t-text-hint: rgba(248, 250, 252, 0.58);
      --glass-frosted-border: 1px solid rgba(248, 250, 252, 0.42);
      --glass-clear-border: 1px solid rgba(248, 250, 252, 0.32);
      --glass-elevated-border: 1px solid rgba(248, 250, 252, 0.52);
    }

    :host(.theme-light) {
      --t-card: rgba(255, 255, 255, 0.98);
      --t-card-border: rgba(15, 23, 42, 0.24);
      --t-card-hover: rgba(255, 255, 255, 1);
      --t-sidebar: rgba(255, 255, 255, 0.98);
      --t-topbar: rgba(255, 255, 255, 0.98);
      --t-voicebar: rgba(255, 255, 255, 0.98);
      --t-text-sec: rgba(15, 23, 42, 0.78);
      --t-text-hint: rgba(15, 23, 42, 0.62);
      --glass-frosted-border: 1px solid rgba(15, 23, 42, 0.28);
      --glass-clear-border: 1px solid rgba(15, 23, 42, 0.22);
      --glass-elevated-border: 1px solid rgba(15, 23, 42, 0.34);
    }
  }

  @media (prefers-reduced-transparency: reduce), (max-width: 760px) {
    :host {
      --glass-frosted-blur: none;
      --glass-clear-blur: none;
      --glass-elevated-blur: none;
    }

    *,
    *::before,
    *::after {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
  }
`,Ji=U`
  :host {
    --bg: #060A13;
    --bg2: #0A1120;
    --surface: #111A2B;
    --surface2: #172236;
    --line: rgba(255, 255, 255, 0.07);
    --text: #EEF1F8;
    --text2: #9AA6BD;
    --text3: #64708A;
    --primary: #7C8CFF;
    --primary2: #5B6CF0;
    --cyan: #38D5F5;
    --ok: #4CD7B0;
    --warn: #F6C76A;
    --bad: #FF7B7B;
    --amber: #FFB547;
    --tile-on: #F3F4FA;
    --tile-on-text: #121726;
    --tile-on-sub: #5B6275;
    --r: 22px;

    display: block;
    width: 100vw;
    height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: "MiSans", "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
    overflow: hidden;
    user-select: none;
    -webkit-font-smoothing: antialiased;
  }

  :host([data-theme="light"]),
  :host(.theme-light) {
    --bg: #EEF1F7;
    --bg2: #E6EAF3;
    --surface: #FFFFFF;
    --surface2: #F4F6FB;
    --line: rgba(16, 24, 40, 0.07);
    --text: #141A2A;
    --text2: #5A6479;
    --text3: #8B94A8;
    --tile-on: #FFF6E4;
    --tile-on-text: #2B2210;
    --tile-on-sub: #8A7550;
  }

  * {
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
    padding: 0;
  }

  .screen {
    position: relative;
    width: 100%;
    height: 100%;
    background:
      radial-gradient(900px 500px at 12% 0%, rgba(124, 140, 255, 0.13), transparent 60%),
      radial-gradient(700px 420px at 92% 100%, rgba(56, 213, 245, 0.08), transparent 60%),
      linear-gradient(180deg, var(--bg2), var(--bg));
    display: grid;
    grid-template-rows: 76px 1fr;
    grid-template-columns: 320px 1fr;
    overflow: hidden;
  }

  /* ===== Top Bar ===== */
  .top {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 0 22px;
    border-bottom: 1px solid var(--line);
    min-width: 0;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 298px;
    flex-shrink: 0;
  }
  .logo {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: linear-gradient(135deg, var(--primary), var(--cyan));
    display: grid;
    place-items: center;
    color: #06101f;
    font-weight: 800;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.35);
    flex-shrink: 0;
  }
  .brand .t1 {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.2px;
  }
  .brand .t2 {
    font-size: 12px;
    color: var(--text2);
  }
  .tabs {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    flex: 1;
    padding: 4px 2px;
    scrollbar-width: none;
  }
  .tabs::-webkit-scrollbar {
    display: none;
  }
  .tab {
    height: 46px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 15px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    transition: 0.16s;
    flex-shrink: 0;
  }
  .tab .dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--ok);
  }
  .tab.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.38);
  }
  .tab.active .dot {
    background: #fff;
  }
  .top-right {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
  }
  .net {
    height: 38px;
    padding: 0 13px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: var(--text2);
    cursor: pointer;
    white-space: nowrap;
  }
  .net i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--ok);
    box-shadow: 0 0 10px var(--ok);
    display: inline-block;
  }
  .net.warn i {
    background: var(--warn);
    box-shadow: 0 0 10px var(--warn);
  }
  .net.bad i {
    background: var(--bad);
    box-shadow: 0 0 10px var(--bad);
  }
  .ibtn {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    color: var(--text2);
    flex-shrink: 0;
  }
  .ibtn:active {
    transform: scale(0.95);
  }
  .mus-pill {
    height: 46px;
    padding: 0 16px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 9px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text2);
    transition: 0.16s;
    white-space: nowrap;
  }
  .mus-pill.on {
    color: var(--text);
    border-color: rgba(124, 140, 255, 0.45);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.22), rgba(56, 213, 245, 0.12));
  }
  .mus-pill.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 18px rgba(124, 140, 255, 0.38);
  }
  .eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 14px;
  }
  .eq i {
    width: 3px;
    background: currentColor;
    border-radius: 2px;
    height: 4px;
    transition: 0.2s;
    display: inline-block;
  }
  .playing .eq i:nth-child(1) {
    animation: eq 0.7s infinite ease-in-out;
  }
  .playing .eq i:nth-child(2) {
    animation: eq 0.55s 0.15s infinite ease-in-out;
  }
  .playing .eq i:nth-child(3) {
    animation: eq 0.65s 0.3s infinite ease-in-out;
  }
  @keyframes eq {
    0%, 100% { height: 4px; }
    50% { height: 14px; }
  }

  /* ===== Left Column (Home Context) ===== */
  .side {
    padding: 18px 18px 18px 22px;
    border-right: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
    overflow-y: auto;
    scrollbar-width: none;
  }
  .side::-webkit-scrollbar {
    display: none;
  }
  .clock-card {
    padding: 16px 18px;
    border-radius: var(--r);
    background: var(--surface);
    border: 1px solid var(--line);
    flex-shrink: 0;
  }
  .time-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
  }
  .time {
    font-size: 62px;
    font-weight: 300;
    letter-spacing: -2px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .date {
    font-size: 13px;
    color: var(--text2);
    margin-top: 6px;
  }
  .wx {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
    color: var(--text2);
  }
  .wx b {
    color: var(--text);
    font-size: 15px;
  }
  .env {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    flex-shrink: 0;
  }
  .env-c {
    padding: 10px 10px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .env-c .k {
    font-size: 11px;
    color: var(--text2);
  }
  .env-c .v {
    font-size: 17px;
    font-weight: 700;
    margin-top: 3px;
    font-variant-numeric: tabular-nums;
  }
  .env-c .v.ok {
    color: var(--ok);
  }

  /* SmartAgent Feed & Question */
  .feed {
    padding: 13px 15px;
    border-radius: 18px;
    background: linear-gradient(160deg, rgba(124, 140, 255, 0.16), rgba(17, 26, 43, 0.92));
    border: 1px solid rgba(124, 140, 255, 0.28);
    display: flex;
    flex-direction: column;
    gap: 7px;
    flex-shrink: 0;
  }
  .feed .tag {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: var(--primary);
    font-weight: 700;
    letter-spacing: 0.4px;
  }
  .feed .msg {
    font-size: 13px;
    line-height: 1.42;
    color: var(--text);
  }
  .feed .acts {
    display: flex;
    gap: 8px;
    margin-top: 2px;
  }
  .chip-btn {
    height: 32px;
    padding: 0 12px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.08);
    color: var(--text);
    border: 1px solid var(--line);
  }
  .chip-btn.pri {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }
  .chip-btn:active {
    transform: scale(0.97);
  }

  .q {
    padding: 13px 15px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid rgba(246, 199, 106, 0.35);
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex-shrink: 0;
  }
  .q .hd {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--warn);
    font-weight: 700;
  }
  .q .qt {
    font-size: 13px;
    line-height: 1.4;
  }
  .q .acts {
    display: flex;
    gap: 6px;
  }

  /* Bottom Voice Trigger */
  .voice {
    margin-top: auto;
    height: 70px;
    border-radius: 20px;
    padding: 0 16px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.24), rgba(56, 213, 245, 0.16));
    border: 1px solid rgba(124, 140, 255, 0.4);
    display: flex;
    align-items: center;
    gap: 14px;
    text-align: left;
    flex-shrink: 0;
  }
  .orb {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    flex-shrink: 0;
    background: radial-gradient(circle at 35% 30%, #fff, var(--cyan) 40%, var(--primary) 78%);
    box-shadow: 0 0 24px rgba(56, 213, 245, 0.55);
    animation: pulse 3s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.06); }
  }
  .voice .t1 {
    font-size: 15px;
    font-weight: 700;
  }
  .voice .t2 {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* ===== Right Main Control ===== */
  .main {
    padding: 18px 24px 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  .rhead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-shrink: 0;
  }
  .rhead h2 {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
  }
  .rhead .meta {
    display: flex;
    gap: 8px;
    align-items: center;
    flex-wrap: wrap;
  }
  .pill {
    height: 32px;
    padding: 0 12px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 12px;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .pill.occ {
    color: var(--ok);
    border-color: rgba(76, 215, 176, 0.35);
    background: rgba(76, 215, 176, 0.1);
  }

  /* Scenes Row */
  .scenes {
    display: flex;
    gap: 10px;
    overflow-x: auto;
    padding-bottom: 2px;
    scrollbar-width: none;
    flex-shrink: 0;
  }
  .scenes::-webkit-scrollbar {
    display: none;
  }
  .scene {
    position: relative;
    overflow: hidden;
    min-width: 156px;
    height: 84px;
    padding: 12px 15px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    flex-shrink: 0;
  }
  .scene:active {
    transform: scale(0.98);
  }
  .scene .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .scene .nm {
    font-size: 15px;
    font-weight: 700;
  }
  .scene .ds {
    font-size: 11px;
    color: var(--text2);
  }
  .scene.hold {
    border-color: rgba(246, 199, 106, 0.32);
  }
  .scene .bar {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 100%;
    width: 0%;
    background: rgba(246, 199, 106, 0.22);
    pointer-events: none;
    transition: width 0.05s linear;
  }

  /* Scrollable Content Area */
  .scroll {
    flex: 1;
    overflow-y: auto;
    padding-right: 4px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-height: 0;
  }
  .scroll::-webkit-scrollbar {
    width: 4px;
  }
  .scroll::-webkit-scrollbar-thumb {
    background: var(--line);
    border-radius: 4px;
  }

  .sec-t {
    font-size: 13px;
    color: var(--text2);
    font-weight: 600;
    margin: 2px 0 8px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  /* All-home Room Cards Grid */
  .rooms {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
  }
  .rcard {
    height: 150px;
    padding: 15px 16px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    position: relative;
    overflow: hidden;
    cursor: pointer;
  }
  .rcard.has-on {
    background: linear-gradient(155deg, rgba(255, 181, 71, 0.16), var(--surface) 68%);
    border-color: rgba(255, 181, 71, 0.35);
  }
  .rcard .top-r {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .rcard .rn {
    font-size: 18px;
    font-weight: 700;
  }
  .rcard .occ {
    font-size: 11px;
    color: var(--text3);
  }
  .rcard .occ.on {
    color: var(--ok);
    font-weight: 600;
  }
  .rcard .env-mini {
    font-size: 13px;
    color: var(--text2);
    font-variant-numeric: tabular-nums;
  }
  .rcard .quick {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .qpill {
    height: 34px;
    padding: 0 12px;
    border-radius: 11px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-size: 12px;
    font-weight: 600;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .qpill.on {
    background: var(--amber);
    color: #1d1404;
    border-color: transparent;
  }

  /* Device Tile Grid */
  .grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  .tile {
    position: relative;
    overflow: hidden;
    height: 132px;
    padding: 14px 15px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: left;
    transition: transform 0.12s, background 0.18s;
    touch-action: none;
    cursor: pointer;
  }
  .tile:active {
    transform: scale(0.985);
  }
  .tile.on {
    background: var(--tile-on);
    color: var(--tile-on-text);
    border-color: transparent;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.25);
  }
  .tile .fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: 0%;
    background: linear-gradient(90deg, rgba(255, 181, 71, 0.38), rgba(255, 181, 71, 0.14));
    pointer-events: none;
    transition: width 0.08s;
  }
  .tile > * {
    position: relative;
    z-index: 1;
  }
  .tile .th {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .tile .ic {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.07);
    display: grid;
    place-items: center;
    color: var(--text2);
  }
  .tile.on .ic {
    background: rgba(18, 23, 38, 0.09);
    color: #d98200;
  }
  .tile.on.cool .ic {
    color: #1677ff;
  }
  .tile .more {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    display: grid;
    place-items: center;
    color: var(--text3);
    font-size: 16px;
  }
  .tile.on .more {
    color: var(--tile-on-sub);
  }
  .tile .rm {
    font-size: 11px;
    color: var(--text2);
  }
  .tile.on .rm {
    color: var(--tile-on-sub);
  }
  .tile .nm {
    font-size: 15px;
    font-weight: 700;
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tile .st {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
    font-variant-numeric: tabular-nums;
  }
  .tile.on .st {
    color: var(--tile-on-sub);
    font-weight: 600;
  }
  .tile.offline {
    opacity: 0.48;
  }

  /* Truthful command receipt badge on tile */
  .badge {
    height: 22px;
    padding: 0 8px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .badge.sending {
    background: rgba(56, 213, 245, 0.18);
    color: var(--cyan);
  }
  .badge.ok {
    background: rgba(76, 215, 176, 0.2);
    color: var(--ok);
  }
  .badge.unknown {
    background: rgba(246, 199, 106, 0.22);
    color: var(--warn);
  }
  .spin {
    width: 10px;
    height: 10px;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: sp 0.7s linear infinite;
    display: inline-block;
  }
  @keyframes sp {
    to { transform: rotate(360deg); }
  }

  /* ===== Background Music Page & Now Playing Dock ===== */
  .dock {
    height: 76px;
    padding: 10px 16px;
    border-radius: 20px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.2), rgba(17, 26, 43, 0.96) 65%);
    border: 1px solid rgba(124, 140, 255, 0.35);
    display: flex;
    align-items: center;
    gap: 14px;
    flex-shrink: 0;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .dock .cov {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: #fff;
    background: linear-gradient(135deg, #6b7cff, #38d5f5);
    box-shadow: 0 6px 16px rgba(56, 213, 245, 0.28);
  }
  .dock .meta {
    min-width: 0;
    flex: 1;
  }
  .dock .tt {
    font-size: 15px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dock .ar {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .dock .zones {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
  }
  .dock .zchip {
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.08);
    color: var(--text);
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
  .dock .ctrls {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .dock .cbtn {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: rgba(255, 255, 255, 0.08);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .dock .cbtn.pri {
    background: var(--primary);
    color: #fff;
  }
  .dock .p {
    position: absolute;
    left: 0;
    bottom: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
  }

  .mpage {
    display: grid;
    grid-template-columns: 1.2fr 1fr;
    gap: 14px;
    flex: 1;
    min-height: 0;
  }
  .mcol {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
    overflow-y: auto;
    padding-right: 2px;
  }
  .mnow {
    padding: 20px;
    border-radius: 24px;
    background:
      radial-gradient(420px 240px at 15% 15%, rgba(124, 140, 255, 0.28), transparent 70%),
      radial-gradient(360px 220px at 90% 90%, rgba(56, 213, 245, 0.18), transparent 70%),
      var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .mhero {
    display: flex;
    gap: 18px;
    align-items: center;
  }
  .mcover {
    width: 132px;
    height: 132px;
    border-radius: 24px;
    flex-shrink: 0;
    background: linear-gradient(135deg, #7c8cff, #38d5f5 60%, #4cd7b0);
    box-shadow: 0 16px 34px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 14px;
    color: #071224;
    font-weight: 800;
  }
  .mcover .tag {
    font-size: 11px;
    opacity: 0.78;
  }
  .mcover .big {
    font-size: 20px;
    line-height: 1.15;
  }
  .mmeta {
    min-width: 0;
    flex: 1;
  }
  .mmeta .src {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    padding: 0 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    font-size: 11px;
    color: var(--text2);
  }
  .mmeta .tt {
    font-size: 24px;
    font-weight: 700;
    margin-top: 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .mmeta .ar {
    font-size: 14px;
    color: var(--text2);
    margin-top: 4px;
  }
  .mmeta .sub {
    font-size: 12px;
    color: var(--ok);
    margin-top: 8px;
  }

  .seek {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .seek-bar {
    height: 10px;
    border-radius: 999px;
    background: var(--surface2);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .seek-fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
  }
  .seek-time {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text2);
    font-variant-numeric: tabular-nums;
  }

  .mctrl {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .mcbtn {
    width: 52px;
    height: 52px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .mcbtn.on {
    color: var(--primary);
    border-color: var(--primary);
    background: rgba(124, 140, 255, 0.14);
  }
  .mcbtn.play {
    width: 72px;
    height: 60px;
    border-radius: 20px;
    background: var(--primary);
    color: #fff;
    border: 0;
    box-shadow: 0 10px 24px rgba(124, 140, 255, 0.4);
  }
  .mvol {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .mvol .bar {
    flex: 1;
    height: 36px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .mvol .fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.55;
  }
  .mvol .lbl {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    font-weight: 600;
  }

  .pl-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .plc {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
    cursor: pointer;
  }
  .plc.on {
    border-color: var(--primary);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.2), var(--surface));
  }
  .plc .sw {
    width: 44px;
    height: 44px;
    border-radius: 13px;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    color: #fff;
    font-weight: 800;
  }
  .plc .nm {
    font-size: 14px;
    font-weight: 700;
  }
  .plc .ds {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }

  .mzones {
    padding: 16px;
    border-radius: 22px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .zrow {
    padding: 11px 12px;
    border-radius: 16px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .zrow.on {
    border-color: rgba(124, 140, 255, 0.45);
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.14), var(--surface2));
  }
  .zrow.offline {
    opacity: 0.45;
  }
  .ztop {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .ztop .nm {
    font-size: 14px;
    font-weight: 700;
  }
  .ztop .st {
    font-size: 11px;
    color: var(--text2);
  }
  .tgl {
    width: 48px;
    height: 28px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.12);
    position: relative;
    transition: 0.18s;
  }
  .tgl::after {
    content: "";
    position: absolute;
    top: 3px;
    left: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #fff;
    transition: 0.18s;
  }
  .tgl.on {
    background: var(--primary);
  }
  .tgl.on::after {
    left: 23px;
  }
  .zvol {
    height: 28px;
    border-radius: 9px;
    background: rgba(0, 0, 0, 0.22);
    position: relative;
    overflow: hidden;
    cursor: pointer;
    touch-action: none;
  }
  .zvol .fill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.55;
  }
  .zvol .lbl {
    position: relative;
    z-index: 1;
    height: 100%;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: var(--text2);
  }

  /* Room Speaker Tile */
  .tile.spk.on {
    background: linear-gradient(145deg, #232b4e, #172236);
    color: #eef1f8;
    border-color: rgba(124, 140, 255, 0.5);
  }
  .tile.spk.on .rm,
  .tile.spk.on .st,
  .tile.spk.on .more {
    color: #9aa6bd;
  }
  .tile.spk.on .ic {
    background: rgba(124, 140, 255, 0.22);
    color: var(--cyan);
  }
  .tile.spk .fill {
    background: linear-gradient(90deg, rgba(124, 140, 255, 0.42), rgba(56, 213, 245, 0.16));
  }

  /* Environment Alert Banner */
  .alert {
    padding: 12px 16px;
    border-radius: 16px;
    background: rgba(246, 199, 106, 0.12);
    border: 1px solid rgba(246, 199, 106, 0.35);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 13px;
  }
  .alert b {
    color: var(--warn);
  }

  /* ===== Slide-out Detail Sheet ===== */
  .sheet-mask {
    position: absolute;
    inset: 0;
    background: rgba(4, 8, 16, 0.58);
    backdrop-filter: blur(8px);
    opacity: 0;
    pointer-events: none;
    transition: 0.22s;
    z-index: 30;
    display: flex;
    justify-content: flex-end;
  }
  .sheet-mask.open {
    opacity: 1;
    pointer-events: auto;
  }
  .sheet {
    width: 460px;
    height: 100%;
    background: var(--bg2);
    border-left: 1px solid var(--line);
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 18px;
    transform: translateX(100%);
    transition: 0.24s cubic-bezier(0.2, 0.9, 0.2, 1);
    overflow-y: auto;
  }
  .sheet-mask.open .sheet {
    transform: translateX(0);
  }
  .sheet-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sheet-hd .tt {
    font-size: 20px;
    font-weight: 700;
  }
  .sheet-hd .sub {
    font-size: 12px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* Light vertical slider in sheet */
  .vslider-wrap {
    display: flex;
    gap: 22px;
    align-items: center;
    justify-content: center;
    margin: 10px 0;
  }
  .vslider {
    width: 150px;
    height: 330px;
    border-radius: 34px;
    background: var(--surface);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
  }
  .vslider .vfill {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 50%;
    background: linear-gradient(180deg, #ffd27d, #ff9f2e);
    transition: height 0.06s;
  }
  .vslider .vlbl {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 22px 0;
    font-weight: 700;
    font-size: 22px;
    mix-blend-mode: difference;
    color: #fff;
  }
  .ct-row {
    display: flex;
    gap: 10px;
    justify-content: center;
  }
  .ct {
    width: 58px;
    height: 58px;
    border-radius: 18px;
    border: 2px solid transparent;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    font-weight: 700;
    color: #1b1b1b;
  }
  .ct.sel {
    border-color: var(--text);
  }

  /* Climate Dial in sheet */
  .dial {
    width: 270px;
    height: 270px;
    margin: 6px auto;
    position: relative;
    display: grid;
    place-items: center;
  }
  .dial svg {
    position: absolute;
    inset: 0;
  }
  .dial .temp {
    font-size: 56px;
    font-weight: 300;
    font-variant-numeric: tabular-nums;
  }
  .dial .sub {
    font-size: 13px;
    color: var(--text2);
    text-align: center;
  }
  .step-row {
    display: flex;
    justify-content: center;
    gap: 18px;
  }
  .rbtn {
    width: 64px;
    height: 64px;
    border-radius: 20px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 26px;
    font-weight: 600;
  }
  .seg {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .seg button {
    height: 50px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 13px;
    font-weight: 600;
    color: var(--text2);
  }
  .seg button.on {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }

  /* Curtain visual */
  .curtain-vis {
    height: 200px;
    border-radius: 20px;
    background: linear-gradient(180deg, #6fa8dc, #1e2f4d);
    position: relative;
    overflow: hidden;
    border: 1px solid var(--line);
  }
  .pane {
    position: absolute;
    top: 0;
    bottom: 0;
    width: 30%;
    background: repeating-linear-gradient(90deg, #263654 0 12px, #1c2942 12px 24px);
    transition: width 0.2s;
  }
  .pane.r {
    right: 0;
  }
  .hslider {
    height: 52px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    position: relative;
    overflow: hidden;
    touch-action: none;
    cursor: pointer;
  }
  .hslider .hfill {
    position: absolute;
    inset: 0 auto 0 0;
    background: linear-gradient(90deg, var(--primary), var(--cyan));
    opacity: 0.45;
  }
  .hslider .hlbl {
    position: relative;
    z-index: 1;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 18px;
    font-weight: 700;
  }

  .sheet-foot {
    margin-top: auto;
    padding: 14px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    color: var(--text2);
  }

  /* ===== Voice Overlay ===== */
  .vo {
    position: absolute;
    inset: 0;
    z-index: 40;
    background: radial-gradient(600px 400px at 50% 42%, rgba(124, 140, 255, 0.28), rgba(6, 10, 19, 0.94) 70%);
    backdrop-filter: blur(14px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 22px;
    opacity: 0;
    pointer-events: none;
    transition: 0.22s;
  }
  .vo.open {
    opacity: 1;
    pointer-events: auto;
  }
  .vorb {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #fff, var(--cyan) 42%, var(--primary) 78%);
    box-shadow: 0 0 80px rgba(56, 213, 245, 0.65);
    animation: pulse 1.8s ease-in-out infinite;
  }
  .vsteps {
    display: flex;
    gap: 10px;
  }
  .vstep {
    height: 34px;
    padding: 0 14px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 13px;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
  }
  .vstep.on {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
  }
  .vtranscript {
    font-size: 26px;
    font-weight: 600;
    min-height: 36px;
    text-align: center;
    padding: 0 32px;
  }
  .vreply {
    font-size: 16px;
    color: var(--ok);
    min-height: 24px;
    text-align: center;
    padding: 0 32px;
  }

  /* ===== Ambient Screensaver ===== */
  .saver {
    position: absolute;
    inset: 0;
    z-index: 50;
    background: #020409;
    color: #dde3f0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 56px 64px;
    opacity: 0;
    pointer-events: none;
    transition: 0.35s;
    cursor: pointer;
  }
  .saver.open {
    opacity: 1;
    pointer-events: auto;
  }
  .saver .big-t {
    font-size: 168px;
    font-weight: 200;
    letter-spacing: -6px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }
  .saver .big-d {
    font-size: 22px;
    color: #7d89a3;
    margin-top: 10px;
  }
  .saver .bot {
    display: flex;
    gap: 36px;
    font-size: 18px;
    color: #8b96ad;
  }
  .saver .bot b {
    color: #eef1f8;
  }

  /* ===== Settings / Pairing Drawer ===== */
  .settings-section {
    padding: 16px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .settings-section h4 {
    margin: 0;
    font-size: 14px;
    color: var(--text);
  }
  .settings-input {
    width: 100%;
    height: 42px;
    padding: 0 12px;
    border-radius: 12px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text);
    font-size: 13px;
    user-select: text;
  }

  /* ===== V5 Mobile Client Adaptive Mode (.screen.mobile-mode) ===== */
  .screen.mobile-mode {
    display: flex;
    flex-direction: column;
    max-width: 480px;
    margin: 0 auto;
    border-left: 1px solid var(--line);
    border-right: 1px solid var(--line);
    box-shadow: 0 0 60px rgba(0, 0, 0, 0.55);
  }
  @media (max-width: 820px) {
    .screen.mobile-mode {
      max-width: 100%;
      border-left: none;
      border-right: none;
    }
  }
  .m-shell {
    display: flex;
    flex-direction: column;
    height: 100%;
    width: 100%;
    min-height: 0;
    position: relative;
    overflow: hidden;
  }
  .m-shell.elder {
    font-size: 112%;
  }
  .m-header {
    height: 60px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid var(--line);
    background: rgba(10, 17, 32, 0.78);
    backdrop-filter: blur(14px);
    flex-shrink: 0;
  }
  :host([data-theme='light']) .m-header {
    background: rgba(255, 255, 255, 0.85);
  }
  .m-brand {
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .m-brand .dot {
    background: linear-gradient(135deg, var(--primary), var(--cyan));
    color: #fff;
    display: grid;
    place-items: center;
    font-weight: 800;
    flex-shrink: 0;
  }
  .m-b-title {
    font-size: 15px;
    font-weight: 800;
    line-height: 1.15;
  }
  .m-b-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }
  .m-hdr-right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex-shrink: 0;
  }
  .status-pill {
    height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text2);
  }
  .sdot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--ok);
    box-shadow: 0 0 8px var(--ok);
  }
  .sdot.warn {
    background: var(--warn);
    box-shadow: 0 0 8px var(--warn);
  }
  .sdot.bad {
    background: var(--bad);
    box-shadow: 0 0 8px var(--bad);
  }
  .m-ibtn {
    width: 34px;
    height: 34px;
    border-radius: 10px;
    font-size: 14px;
  }

  .m-viewport {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    padding: 12px 14px 136px;
    scrollbar-width: none;
  }
  .m-viewport::-webkit-scrollbar {
    display: none;
  }
  .m-tab-body {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .m-room-pills {
    display: flex;
    gap: 7px;
    overflow-x: auto;
    scrollbar-width: none;
    padding-bottom: 2px;
  }
  .m-room-pills::-webkit-scrollbar {
    display: none;
  }
  .m-rpill {
    height: 34px;
    padding: 0 13px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 12px;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .m-rpill.active {
    background: var(--primary);
    color: #fff;
    border-color: transparent;
    box-shadow: 0 6px 14px rgba(124, 140, 255, 0.34);
  }
  .m-occ-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--ok);
    display: inline-block;
  }

  .m-env-strip {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 5px;
    padding: 8px 6px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .m-env-cell {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 2px;
  }
  .m-env-cell .k {
    font-size: 10px;
    color: var(--text3);
  }
  .m-env-cell .v {
    font-size: 12px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .m-env-cell .v.ok {
    color: var(--ok);
  }
  .m-env-cell .v.amber {
    color: var(--amber);
  }

  .m-sec-hd {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-top: 2px;
    font-size: 13px;
    font-weight: 700;
  }
  .m-sec-hd .sub {
    font-size: 11px;
    font-weight: 500;
    color: var(--text3);
  }

  .m-scenes .m-scene {
    min-width: 138px;
    height: 78px;
    padding: 10px 12px;
  }

  .m-room-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-rcard {
    padding: 11px 12px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 9px;
    cursor: pointer;
  }
  .m-rcard.lit {
    border-color: rgba(255, 181, 71, 0.35);
    background: linear-gradient(160deg, rgba(255, 181, 71, 0.1), var(--surface) 75%);
  }
  .m-rcard.rest {
    border-color: rgba(124, 140, 255, 0.42);
    background: linear-gradient(160deg, rgba(124, 140, 255, 0.14), var(--surface) 80%);
  }
  .m-rc-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  .m-rc-name {
    font-size: 14px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .m-rc-env {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }
  .m-rc-cnt {
    font-size: 10px;
    color: var(--text3);
  }
  .m-rc-actions {
    display: flex;
    gap: 6px;
  }
  .m-mini-pill {
    flex: 1;
    height: 27px;
    border-radius: 8px;
    background: var(--surface2);
    border: 1px solid var(--line);
    color: var(--text2);
    font-size: 11px;
    font-weight: 600;
    padding: 0 6px;
    white-space: nowrap;
  }
  .m-mini-pill.lit {
    background: rgba(255, 181, 71, 0.2);
    color: var(--amber);
    border-color: rgba(255, 181, 71, 0.4);
  }
  .m-mini-pill.rest {
    background: rgba(124, 140, 255, 0.24);
    color: #c2cbff;
    border-color: rgba(124, 140, 255, 0.45);
  }

  .m-tile-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-tile {
    min-height: 98px;
    padding: 11px 12px;
  }
  .m-tile .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .m-tile .ico {
    width: 34px;
    height: 34px;
    border-radius: 11px;
    background: rgba(255, 255, 255, 0.07);
    display: grid;
    place-items: center;
    color: var(--text);
  }
  .m-tile.on .ico {
    background: rgba(18, 23, 38, 0.1);
    color: #121726;
  }
  .m-badge {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
  }
  .m-badge.ok {
    background: rgba(76, 215, 176, 0.2);
    color: var(--ok);
  }
  .m-badge.wait {
    background: rgba(56, 213, 245, 0.2);
    color: var(--cyan);
  }
  .m-badge.warn {
    background: rgba(246, 199, 106, 0.22);
    color: var(--warn);
  }
  .m-badge.off {
    background: rgba(255, 123, 123, 0.2);
    color: var(--bad);
  }
  .m-badge.lock {
    background: rgba(124, 140, 255, 0.18);
    color: var(--primary);
  }

  .m-room-hero {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-rh-top {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 8px;
  }
  .m-rh-title {
    font-size: 16px;
    font-weight: 800;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .m-rh-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 4px;
    line-height: 1.4;
  }
  .m-rh-Presets {
    display: flex;
    gap: 7px;
    flex-wrap: wrap;
  }

  /* Steward & Activity & Inbox */
  .m-sub-seg {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6px;
    padding: 4px;
    border-radius: 14px;
    background: var(--surface);
    border: 1px solid var(--line);
  }
  .m-sub-seg button {
    height: 34px;
    border-radius: 10px;
    font-size: 12px;
    font-weight: 700;
    color: var(--text2);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }
  .m-sub-seg button.on {
    background: var(--primary);
    color: #fff;
  }
  .m-cnt-dot {
    padding: 1px 6px;
    border-radius: 999px;
    background: var(--warn);
    color: #141824;
    font-size: 10px;
    font-weight: 800;
  }
  .m-filter-row {
    display: flex;
    gap: 6px;
  }
  .m-fpill {
    height: 28px;
    padding: 0 11px;
    border-radius: 999px;
    background: var(--surface);
    border: 1px solid var(--line);
    font-size: 11px;
    font-weight: 600;
    color: var(--text2);
  }
  .m-fpill.on {
    background: rgba(124, 140, 255, 0.22);
    color: var(--text);
    border-color: var(--primary);
  }
  .m-chain-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-chain-card {
    padding: 12px 13px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .m-chain-card.unknown {
    border-color: rgba(246, 199, 106, 0.4);
  }
  .m-chain-card.blocked {
    border-color: rgba(255, 123, 123, 0.4);
  }
  .m-cc-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .m-cc-room {
    font-size: 10px;
    font-weight: 700;
    padding: 2px 7px;
    border-radius: 6px;
    background: var(--surface2);
    color: var(--text2);
    margin-right: 6px;
  }
  .m-cc-title {
    font-size: 13px;
    font-weight: 700;
  }
  .m-cc-status {
    font-size: 11px;
    font-weight: 700;
  }
  .m-cc-status.ok {
    color: var(--ok);
  }
  .m-cc-status.unknown {
    color: var(--warn);
  }
  .m-cc-status.blocked {
    color: var(--bad);
  }
  .m-cc-time {
    font-size: 11px;
    color: var(--text3);
  }
  .m-ladder {
    display: flex;
    flex-direction: column;
    gap: 5px;
    padding: 8px 10px;
    border-radius: 12px;
    background: var(--surface2);
    font-size: 11px;
  }
  .m-step {
    display: flex;
    justify-content: space-between;
    gap: 10px;
  }
  .m-step .k {
    color: var(--text3);
    flex-shrink: 0;
  }
  .m-step .v {
    color: var(--text);
    text-align: right;
    word-break: break-all;
  }
  .m-step .v.code {
    font-family: monospace;
    color: var(--cyan);
  }
  .m-step .v.ok {
    color: var(--ok);
    font-weight: 700;
  }
  .m-step .v.unknown {
    color: var(--warn);
    font-weight: 700;
  }
  .m-step .v.blocked {
    color: var(--bad);
    font-weight: 700;
  }

  .m-inbox-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .m-inbox-card.resolved {
    opacity: 0.62;
  }
  .m-ic-top {
    display: flex;
    justify-content: space-between;
    font-size: 11px;
  }
  .m-ic-tag {
    font-weight: 700;
    color: var(--primary);
  }
  .m-ic-tag.warn {
    color: var(--warn);
  }
  .m-ic-time {
    color: var(--text3);
  }
  .m-ic-title {
    font-size: 14px;
    font-weight: 700;
  }
  .m-ic-desc {
    font-size: 12px;
    color: var(--text2);
    line-height: 1.4;
  }
  .m-ic-done {
    font-size: 11px;
    color: var(--ok);
    font-weight: 700;
    margin-top: 4px;
  }

  /* Chat & NL Scene */
  .m-chat-box,
  .m-nl-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-chat-msgs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 250px;
    overflow-y: auto;
  }
  .m-cmsg {
    display: flex;
    flex-direction: column;
    max-width: 86%;
  }
  .m-cmsg.user {
    align-self: flex-end;
    align-items: flex-end;
  }
  .m-cbubble {
    padding: 9px 12px;
    border-radius: 14px;
    background: var(--surface2);
    font-size: 12px;
    line-height: 1.45;
  }
  .m-cmsg.user .m-cbubble {
    background: var(--primary);
    color: #fff;
  }
  .m-ctime {
    font-size: 10px;
    color: var(--text3);
    margin-top: 2px;
  }
  .m-chat-Prompts {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    scrollbar-width: none;
  }
  .m-cprompt {
    height: 28px;
    padding: 0 10px;
    border-radius: 999px;
    background: var(--surface2);
    border: 1px solid var(--line);
    font-size: 11px;
    color: var(--text2);
    white-space: nowrap;
  }
  .m-chat-input-row,
  .m-nl-input-row {
    display: flex;
    gap: 8px;
  }
  .m-nl-hd {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;
    font-weight: 700;
  }
  .m-nl-desc {
    font-size: 12px;
    color: var(--text2);
    line-height: 1.4;
  }
  .m-scene-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-scene-card {
    min-width: 0;
    width: 100%;
    height: 82px;
  }
  .m-strategy-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .m-strat-item {
    padding: 12px 14px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .m-st-title {
    font-size: 13px;
    font-weight: 700;
  }
  .m-st-desc {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
  }

  /* Guard & Music */
  .m-guard-banner {
    padding: 12px 14px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(76, 215, 176, 0.14), rgba(17, 26, 43, 0.92));
    border: 1px solid rgba(76, 215, 176, 0.32);
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .m-gb-ico {
    font-size: 24px;
  }
  .m-gb-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--ok);
  }
  .m-gb-sub {
    font-size: 11px;
    color: var(--text2);
    margin-top: 2px;
    line-height: 1.38;
  }
  .m-guard-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 9px;
  }
  .m-gcard {
    padding: 12px;
    border-radius: 16px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .m-gc-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .m-gc-name {
    font-size: 12px;
    font-weight: 700;
  }
  .m-gc-val {
    font-size: 13px;
    font-weight: 800;
  }
  .m-gc-val.ok {
    color: var(--ok);
  }
  .m-gc-meta {
    font-size: 10px;
    color: var(--text3);
  }
  .m-music-card {
    padding: 13px 14px;
    border-radius: 18px;
    background: var(--surface);
    border: 1px solid var(--line);
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .m-mc-top {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .m-mc-art {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    font-size: 22px;
    color: #fff;
    flex-shrink: 0;
  }
  .m-mc-tag {
    font-size: 10px;
    color: var(--primary);
    font-weight: 700;
  }
  .m-mc-title {
    font-size: 14px;
    font-weight: 800;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .m-mc-sub {
    font-size: 11px;
    color: var(--text2);
  }
  .m-mc-ctrls {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .m-zone-chips {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 7px;
  }
  .m-zchip {
    height: 34px;
    padding: 0 10px;
    border-radius: 10px;
    background: var(--surface2);
    border: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: var(--text2);
  }
  .m-zchip.on {
    border-color: var(--primary);
    background: rgba(124, 140, 255, 0.16);
    color: var(--text);
    font-weight: 700;
  }

  /* Floating Mini Music + Voice Bar & Bottom 4-Tab Nav */
  .m-float-dock {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 68px;
    z-index: 20;
    display: flex;
    gap: 8px;
    align-items: center;
  }
  .m-mini-player {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0 12px;
    border-radius: 16px;
    background: rgba(17, 26, 43, 0.92);
    backdrop-filter: blur(16px);
    border: 1px solid var(--line2);
    display: flex;
    align-items: center;
    gap: 9px;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }
  :host([data-theme='light']) .m-mini-player {
    background: rgba(255, 255, 255, 0.92);
  }
  .m-mp-info {
    flex: 1;
    min-width: 0;
  }
  .m-mp-title {
    font-size: 12px;
    font-weight: 700;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .m-mp-sub {
    font-size: 10px;
    color: var(--text2);
  }
  .m-mp-btn {
    width: 30px;
    height: 30px;
    border-radius: 9px;
    background: var(--surface2);
    color: var(--text);
    font-size: 12px;
    display: grid;
    place-items: center;
  }
  .m-voice-fab {
    height: 48px;
    padding: 0 13px;
    border-radius: 16px;
    background: linear-gradient(135deg, rgba(124, 140, 255, 0.32), rgba(56, 213, 245, 0.24));
    backdrop-filter: blur(16px);
    border: 1px solid rgba(124, 140, 255, 0.5);
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 700;
    color: var(--text);
    flex-shrink: 0;
    box-shadow: 0 8px 24px rgba(56, 213, 245, 0.25);
  }
  .m-tabbar {
    height: 60px;
    border-top: 1px solid var(--line);
    background: rgba(10, 17, 32, 0.92);
    backdrop-filter: blur(16px);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    flex-shrink: 0;
    z-index: 22;
  }
  :host([data-theme='light']) .m-tabbar {
    background: rgba(255, 255, 255, 0.94);
  }
  .m-tab-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    color: var(--text3);
    font-size: 11px;
    font-weight: 600;
  }
  .m-tab-btn .ico {
    font-size: 17px;
    position: relative;
  }
  .m-tab-btn.active {
    color: var(--primary);
    font-weight: 700;
  }
  .m-nav-dot {
    position: absolute;
    top: -2px;
    right: -6px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--warn);
  }

  /* Bottom Sheet adaptation when in mobile-mode */
  .screen.mobile-mode .sheet-mask {
    align-items: flex-end;
    justify-content: center;
  }
  .screen.mobile-mode .sheet {
    width: 100%;
    max-width: 480px;
    height: auto;
    max-height: 86vh;
    border-left: none;
    border-top: 1px solid var(--line2);
    border-radius: 26px 26px 0 0;
    transform: translateY(100%);
  }
  .screen.mobile-mode .sheet-mask.open .sheet {
    transform: translateY(0);
  }
`;var Zi=Object.defineProperty,Xi=Object.getOwnPropertyDescriptor,Fe=(t,e,i,s)=>{for(var n=s>1?void 0:s?Xi(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&Zi(e,i,n),n};let le=class extends q{constructor(){super(...arguments),this.variant="frosted",this.state="off",this.interactive=!1}render(){return h`
      <div
        class="card ${this.variant} ${this.interactive?"interactive":""}"
        data-state="${this.state}"
      >
        <div class="content">
          <slot></slot>
        </div>
      </div>
    `}};le.styles=[J,U`
    :host {
      display: block;
      box-sizing: border-box;
    }

    .card {
      border-radius: 20px;
      padding: 14px;
      transition: all 0.5s cubic-bezier(0.2, 0, 0, 1);
      position: relative;
      overflow: hidden;
      height: 100%;
      min-height: var(--glass-card-min-height, 150px);
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      border: 1px solid var(--t-card-border, rgba(255, 255, 255, 0.08));
      background: var(--t-card, rgba(255, 255, 255, 0.06));
      color: var(--t-text, #F0F2F5);
    }

    /* 变体 */
    .frosted {
      backdrop-filter: blur(32px) saturate(180%);
      -webkit-backdrop-filter: blur(32px) saturate(180%);
      box-shadow:
        0 8px 32px rgba(0, 0, 0, 0.18),
        inset 0 1px 1px rgba(255, 255, 255, 0.08);
    }

    .clear {
      background: var(--t-card, rgba(255, 255, 255, 0.02));
      backdrop-filter: blur(16px) saturate(120%);
      -webkit-backdrop-filter: blur(16px) saturate(120%);
    }

    .elevated {
      background: var(--t-card-hover, rgba(255, 255, 255, 0.09));
      backdrop-filter: blur(48px) saturate(220%);
      -webkit-backdrop-filter: blur(48px) saturate(220%);
      box-shadow:
        0 24px 64px -8px rgba(0, 0, 0, 0.22),
        inset 0 1px 1px rgba(255, 255, 255, 0.12);
    }

    /* 开启状态：绿色辉光 */
    .card[data-state="on"] {
      background: var(--t-card-on, rgba(92, 219, 149, 0.12));
      border: 1.5px solid var(--t-card-on-border, rgba(92, 219, 149, 0.40));
      box-shadow:
        0 0 10px var(--t-card-on-glow, rgba(92, 219, 149, 0.20)),
        0 0 28px var(--t-card-on-glow, rgba(92, 219, 149, 0.12));
      animation: glow-pulse 4s ease-in-out infinite;
    }

    /* AI 控制状态：紫色辉光（用品牌色变量，两套主题均有定义） */
    .card[data-state="ai-active"] {
      background: color-mix(in srgb, var(--ai-purple, #B388FF) 12%, transparent);
      border: 1.5px solid color-mix(in srgb, var(--ai-purple, #B388FF) 42%, transparent);
      box-shadow:
        0 0 10px color-mix(in srgb, var(--ai-purple, #B388FF) 28%, transparent),
        0 0 28px color-mix(in srgb, var(--ai-purple, #B388FF) 14%, transparent);
      animation: glow-pulse 3s ease-in-out infinite;
    }

    @keyframes glow-pulse {
      0%, 100% { filter: brightness(1); }
      50% { filter: brightness(1.15); }
    }

    .interactive:active {
      transform: scale(0.96) translateY(2px);
      transition-duration: 0.1s;
    }

    /* 顶部高亮折射线 */
    .card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      border-radius: inherit;
      padding: 1px;
      background: linear-gradient(135deg,
        rgba(255, 255, 255, 0.14) 0%,
        transparent 45%,
        transparent 55%,
        rgba(255, 255, 255, 0.05) 100%
      );
      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      pointer-events: none;
      z-index: 2;
    }

    .content {
      position: relative;
      z-index: 1;
      height: 100%;
      display: flex;
      flex-direction: column;
    }
  `];Fe([j({type:String})],le.prototype,"variant",2);Fe([j({type:String})],le.prototype,"state",2);Fe([j({type:Boolean})],le.prototype,"interactive",2);le=Fe([Q("glass-card")],le);var Ki=Object.defineProperty,Yi=Object.getOwnPropertyDescriptor,Vt=(t,e,i,s)=>{for(var n=s>1?void 0:s?Yi(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&Ki(e,i,n),n};let Re=class extends q{constructor(){super(...arguments),this.checked=!1}render(){return h`
      <div
        class="toggle"
        ?data-checked="${this.checked}"
        @click="${t=>{t.stopPropagation();const e=!this.checked;this.dispatchEvent(new CustomEvent("change",{detail:e}))}}"
      >
        <div class="thumb"></div>
      </div>
    `}};Re.styles=[J,U`
    :host {
      display: inline-block;
      vertical-align: middle;
    }

    .toggle {
      width: 52px;
      height: 28px;
      border-radius: 999px;
      background: var(--t-toggle-off, rgba(255, 255, 255, 0.08));
      border: 1px solid var(--t-toggle-off-border, rgba(255, 255, 255, 0.06));
      position: relative;
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.2, 0, 0, 1);
    }

    .toggle[data-checked] {
      background: rgba(92, 219, 149, 0.22);
      border-color: rgba(92, 219, 149, 0.42);
      box-shadow: 0 0 12px rgba(92, 219, 149, 0.18);
    }

    .thumb {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: var(--t-text-hint, #9BA1B0);
      position: absolute;
      top: 3px;
      left: 3px;
      transition: all 0.4s cubic-bezier(0.2, 0, 0, 1);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
    }

    .toggle[data-checked] .thumb {
      transform: translateX(24px);
      background: #fff;
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
    }
  `];Vt([j({type:Boolean})],Re.prototype,"checked",2);Re=Vt([Q("glass-toggle")],Re);var es=Object.defineProperty,ts=Object.getOwnPropertyDescriptor,Oe=(t,e,i,s)=>{for(var n=s>1?void 0:s?ts(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&es(e,i,n),n};let ce=class extends q{constructor(){super(...arguments),this.value=50,this.label="",this._isDragging=!1,this._handleMove=t=>{this._isDragging&&(t.cancelable&&t.preventDefault(),this._updateValue(t),this.dispatchEvent(new CustomEvent("input",{detail:this.value})))},this._handleEnd=()=>{this._isDragging&&(this._isDragging=!1,this.dispatchEvent(new CustomEvent("change",{detail:this.value}))),this._detachWindowListeners()}}render(){return h`
      <div class="container" @mousedown="${this._handleStart}" @touchstart="${this._handleStart}">
        <div class="track" id="track">
          <div class="fill" style="width: ${this.value}%"></div>
          <div class="thumb" style="left: ${this.value}%"></div>
        </div>
        <div class="value-display">${Math.round(this.value)}%</div>
      </div>
    `}_handleStart(t){this._isDragging=!0,this._updateValue(t);const e={passive:!1};window.addEventListener("mousemove",this._handleMove,e),window.addEventListener("mouseup",this._handleEnd,e),window.addEventListener("touchmove",this._handleMove,e),window.addEventListener("touchend",this._handleEnd,e)}disconnectedCallback(){super.disconnectedCallback(),this._isDragging=!1,this._detachWindowListeners()}_detachWindowListeners(){window.removeEventListener("mousemove",this._handleMove),window.removeEventListener("mouseup",this._handleEnd),window.removeEventListener("touchmove",this._handleMove),window.removeEventListener("touchend",this._handleEnd)}_updateValue(t){const e=this.renderRoot.querySelector("#track");if(!e)return;const i=e.getBoundingClientRect(),s="touches"in t?t.touches[0].clientX:t.clientX,r=Math.max(0,Math.min(s-i.left,i.width))/i.width*100;this.value!==r&&(this.value=r)}};ce.styles=[J,U`
    :host {
      display: block;
      width: 100%;
      user-select: none;
      margin: 8px 0;
    }

    .container {
      position: relative;
      height: 36px;
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .track {
      flex: 1;
      height: 10px;
      background: var(--t-track, rgba(255, 255, 255, 0.08));
      border-radius: 999px;
      position: relative;
      transition: background 0.3s;
    }

    .fill {
      height: 100%;
      background: linear-gradient(90deg,
        var(--glass-primary, #7AB8FF),
        color-mix(in srgb, var(--glass-primary, #7AB8FF) 70%, #fff)
      );
      border-radius: 999px;
      box-shadow: 0 0 8px var(--glass-primary-glow, rgba(122, 184, 255, 0.35));
      transition: box-shadow 0.3s;
    }

    .thumb {
      position: absolute;
      width: 22px;
      height: 22px;
      background: #fff;
      border-radius: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.30);
      z-index: 2;
      transition: transform 0.1s, box-shadow 0.2s;
    }

    .container:active .thumb {
      transform: translate(-50%, -50%) scale(1.18);
      box-shadow: 0 0 0 4px var(--glass-primary-glow, rgba(122, 184, 255, 0.25)), 0 3px 10px rgba(0, 0, 0, 0.30);
    }

    .value-display {
      margin-left: 12px;
      font-size: 13px;
      font-weight: 800;
      color: var(--t-text-sec, rgba(240, 242, 245, 0.6));
      width: 36px;
      text-align: right;
      font-family: 'JetBrains Mono', 'Courier New', monospace;
    }
  `];Oe([j({type:Number})],ce.prototype,"value",2);Oe([j({type:String})],ce.prototype,"label",2);Oe([y()],ce.prototype,"_isDragging",2);ce=Oe([Q("glass-slider")],ce);var is=Object.defineProperty,ss=Object.getOwnPropertyDescriptor,Wt=(t,e,i,s)=>{for(var n=s>1?void 0:s?ss(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&is(e,i,n),n};let De=class extends q{constructor(){super(...arguments),this.stats=[]}render(){if(!this.stats||this.stats.length===0)return h`
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; opacity:0.3; gap:12px;">
          <span class="material-icon" data-icon="analytics" aria-hidden="true" style="font-size:40px;"></span>
          <span>暂无能耗数据</span>
        </div>
      `;if(this.stats.some(i=>typeof i.reading=="number"))return h`<div class="chart-container">${this.stats.slice(0,8).map(i=>h`
        <div class="energy-row"><div class="row-header">
          <span class="device-name">${i.name||i.entity_id}</span>
          <span class="time-val">${i.reading} ${i.unit}</span>
        </div></div>`)}</div><div class="legend">表计当前读数；开启时长与空房浪费统计暂未接入</div>`;const t=this.stats.slice(0,8),e=Math.max(...t.map(i=>i.on_minutes),1);return h`
      <div class="chart-container">
        ${t.map(i=>{const s=i.on_minutes/e*100,n=i.on_minutes>0?i.waste_minutes/i.on_minutes*100:0,r=i.entity_id.split(".").pop().replace(/_/g," ");return h`
            <div class="energy-row">
              <div class="row-header">
                <span class="device-name">${r}</span>
                <span class="time-val">${this._formatTime(i.on_minutes)} / 浪费 ${this._formatTime(i.waste_minutes)}</span>
              </div>
              <div class="progress-track">
                <div class="progress-on" style="width: ${s}%">
                  <div class="progress-waste" style="width: ${n}%"></div>
                </div>
              </div>
            </div>
          `})}
      </div>

      <div class="legend">
        <div class="legend-item">
          <div class="legend-dot" style="background: var(--glass-primary)"></div>
          <span>开启时长</span>
        </div>
        <div class="legend-item">
          <div class="legend-dot" style="background: var(--glass-error)"></div>
          <span>空房浪费</span>
        </div>
      </div>
    `}_formatTime(t){if(!t)return"0分钟";const e=Math.floor(t/60),i=Math.floor(t%60);return e>0?`${e}小时${i}分钟`:`${i}分钟`}};De.styles=[J,U`
    :host {
      display: block;
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .chart-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 12px;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .chart-container::-webkit-scrollbar { display: none; }

    .energy-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .row-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }

    .device-name {
      font-weight: 500;
      color: var(--glass-on-surface);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 180px;
    }

    .time-val {
      font-size: 11px;
      opacity: 0.6;
      font-family: 'JetBrains Mono', monospace;
    }

    .progress-track {
      height: 8px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
      position: relative;
      overflow: hidden;
    }

    .progress-on {
      position: absolute;
      left: 0; top: 0; bottom: 0;
      background: var(--glass-primary);
      border-radius: 4px;
      transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 0 10px var(--glass-primary-glow);
    }

    .progress-waste {
      position: absolute;
      right: 0; top: 0; bottom: 0;
      background: var(--glass-error);
      opacity: 0.6;
      transition: width 1s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .legend {
      display: flex;
      gap: 16px;
      font-size: 11px;
      opacity: 0.5;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }

    .legend-item { display: flex; align-items: center; gap: 6px; }
    .legend-dot { width: 8px; height: 8px; border-radius: 50%; }

    .material-icon {
      font-family: 'Material Symbols Outlined';
      font-weight: normal;
      font-style: normal;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      font-feature-settings: 'liga';
    }

    .material-icon::before {
      content: attr(data-icon);
    }
  `];Wt([j({type:Array})],De.prototype,"stats",2);De=Wt([Q("energy-chart")],De);var ns=Object.defineProperty,rs=Object.getOwnPropertyDescriptor,Qt=(t,e,i,s)=>{for(var n=s>1?void 0:s?rs(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&ns(e,i,n),n};let Ie=class extends q{constructor(){super(...arguments),this.events=[]}_labelText(t){const i=String(t||"").trim().toLowerCase();return{person:"人员",car:"车辆",dog:"宠物",cat:"宠物",package:"包裹",face:"人脸"}[i]||"未分类视觉目标"}render(){return!this.events||this.events.length===0?h`
        <div class="empty-state">
          <span class="material-icon" data-icon="videocam_off" aria-hidden="true" style="font-size: 32px;"></span>
          <span>近期无视觉检测事件</span>
        </div>
      `:h`
      <div class="events-container">
        ${this.events.map((t,e)=>{var i;return h`
          <div class="event-card">
            <div class="thumbnail">
              ${t.thumbnail?h`<img src="${t.thumbnail}" alt="视觉事件截图">`:h`<span class="material-icon" data-icon="person" aria-hidden="true" style="opacity: 0.3;"></span>`}
            </div>
            <div class="event-info">
              <div class="camera-name">
                ${e===0?h`<span class="live-dot"></span>`:""}
                ${t.camera}
              </div>
              <div class="event-detail">
                ${t.type==="end"?"离开":"检测到"} ${this._labelText(t.label)} ${(i=t.current_zones)!=null&&i.length?`区域 ${t.current_zones.join(", ")}`:""}
              </div>
              <div class="score-badge">${Math.round(t.score*100)}% 置信度</div>
            </div>
          </div>
        `})}
      </div>
    `}};Ie.styles=[J,U`
    :host {
      display: block;
      height: 100%;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .events-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow-y: auto;
      scrollbar-width: none;
    }
    .events-container::-webkit-scrollbar { display: none; }

    .event-card {
      background: rgba(255, 255, 255, 0.03);
      border-radius: 12px;
      padding: 10px;
      display: flex;
      gap: 12px;
      align-items: center;
      border: 1px solid rgba(255, 255, 255, 0.05);
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .event-card:first-child {
      background: rgba(179, 136, 255, 0.08);
      border: 1px solid rgba(179, 136, 255, 0.2);
      padding: 14px;
    }

    .event-card:first-child::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(90deg, transparent, var(--ai-purple), transparent);
      animation: scan 2s linear infinite;
    }

    @keyframes scan {
      0% { transform: translateY(0); opacity: 0; }
      50% { opacity: 1; }
      100% { transform: translateY(80px); opacity: 0; }
    }

    .live-dot {
      width: 6px;
      height: 6px;
      background: #ff5252;
      border-radius: 50%;
      margin-right: 6px;
      display: inline-block;
      box-shadow: 0 0 10px #ff5252;
      animation: blink 1s infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }

    .event-card:hover {
      background: rgba(255, 255, 255, 0.06);
    }

    .thumbnail {
      width: 64px;
      height: 64px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
    }

    .thumbnail img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .event-info {
      flex: 1;
      min-width: 0;
    }

    .camera-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--glass-on-surface);
      margin-bottom: 2px;
    }

    .event-detail {
      font-size: 11px;
      opacity: 0.6;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .score-badge {
      font-size: 10px;
      background: var(--glass-primary);
      color: white;
      padding: 2px 6px;
      border-radius: 4px;
      margin-top: 4px;
      display: inline-block;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      opacity: 0.3;
      gap: 8px;
      font-size: 13px;
    }

    .material-icon {
      font-family: 'Material Symbols Outlined';
      font-weight: normal;
      font-style: normal;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      font-feature-settings: 'liga';
    }

    .material-icon::before {
      content: attr(data-icon);
    }
  `];Qt([j({type:Array})],Ie.prototype,"events",2);Ie=Qt([Q("frigate-events-panel")],Ie);var os=Object.defineProperty,as=Object.getOwnPropertyDescriptor,Be=(t,e,i,s)=>{for(var n=s>1?void 0:s?as(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&os(e,i,n),n};let ze=class extends q{constructor(){super(...arguments),this.device={}}render(){const t=this.device.attributes||{},e=ii(this.device,"turn_on"),i=(e==null?void 0:e.parameters)||{},s=Number(this.device.brightness),n=t.color_temp_kelvin||(t.color_temp?Math.round(1e6/t.color_temp):null),r=i.color_temp_kelvin||{},o=Number(r.minimum),a=Number(r.maximum),l=Number(n),c=Math.min(100,Math.max(0,Math.round((l-o)/(a-o)*100))),f=t.supported_color_modes||[],m=!!(e&&i.brightness_pct&&Number.isFinite(s)),g=!!(e&&i.color_temp_kelvin&&f.includes("color_temp")&&Number.isFinite(l)&&Number.isFinite(o)&&Number.isFinite(a)&&a>o),v=!!(e&&i.rgb_color&&f.some(p=>["hs","rgb","xy","rgbw","rgbww"].includes(p))),d=[{name:"暖光",color:"#FFB347",k:2700},{name:"自然",color:"#FFE0B2",k:3500},{name:"阅读",color:"#FFF5DC",k:4e3},{name:"冷白",color:"#E8F4FD",k:5e3},{name:"日光",color:"#E3F2FD",k:6e3}].filter(p=>p.k>=o&&p.k<=a);return h`
      <div class="container">
        <!-- 亮度调节 -->
        ${m?h`<div class="section">
          <div class="value-display">
            <div class="label">亮度调节</div>
            <div class="value">${s}<span class="unit">%</span></div>
          </div>
          <glass-slider
            .value="${s}"
            @change="${p=>pe(this,this.device,e,{brightness_pct:p.detail})}"
          ></glass-slider>
        </div>`:""}

        <!-- 色温调节（仅支持色温的灯显示） -->
        ${g?h`
          <div class="section">
            <div class="value-display">
              <div class="label">色温调节</div>
              <div class="value">${l}<span class="unit">K</span></div>
            </div>
            <glass-slider
              style="--glass-primary: #ffb347; --glass-primary-glow: rgba(255,179,71,0.3);"
              .value="${c}"
              @change="${p=>{const x=Math.round(o+p.detail/100*(a-o));pe(this,this.device,e,{color_temp_kelvin:x})}}"
            ></glass-slider>
            <!-- 色温预设快捷按钮 -->
            ${d.length>0?h`
              <div class="color-presets">
                ${d.map(p=>h`
                  <div
                    class="color-dot ${l===p.k?"active":""}"
                    style="background: ${p.color}; color: ${p.color};"
                    title="${p.name} ${p.k}K"
                    @click="${()=>pe(this,this.device,e,{color_temp_kelvin:p.k})}"
                  ></div>
                `)}
              </div>
            `:""}
          </div>
        `:""}

        <!-- RGB 颜色预设（仅支持彩色的灯显示） -->
        ${v?h`
          <div class="section">
            <div class="label">颜色预设</div>
            <div class="color-presets">
              ${[{color:"#FF8A80",rgb:[255,138,128]},{color:"#B388FF",rgb:[179,136,255]},{color:"#80D8FF",rgb:[128,216,255]},{color:"#CCFF90",rgb:[204,255,144]},{color:"#FFD180",rgb:[255,209,128]}].map(p=>h`
                <div
                  class="color-dot"
                  style="background: ${p.color}; color: ${p.color};"
                  @click="${()=>pe(this,this.device,e,{rgb_color:p.rgb})}"
                ></div>
              `)}
            </div>
          </div>
        `:""}
      </div>
    `}};ze.styles=[J,U`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      color: var(--t-text, #F0F2F5);
    }

    .container {
      display: flex;
      flex-direction: column;
      gap: 32px;
      padding: 20px;
    }

    .section {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .label {
      font-size: 14px;
      font-weight: 700;
      color: var(--t-text-sec, rgba(240, 242, 245, 0.55));
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .value-display {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }

    .value {
      font-size: 32px;
      font-weight: 900;
      font-family: 'JetBrains Mono', monospace;
      color: var(--t-text, #F0F2F5);
    }

    .unit {
      font-size: 16px;
      color: var(--t-text-hint, rgba(240, 242, 245, 0.30));
      margin-left: 4px;
    }

    .color-presets {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 12px;
    }

    .color-dot {
      aspect-ratio: 1;
      border-radius: 50%;
      cursor: pointer;
      border: 3px solid var(--t-card-border, rgba(255, 255, 255, 0.10));
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .color-dot:active {
      transform: scale(0.85);
    }

    .color-dot.active {
      border-color: var(--t-text, white);
      box-shadow: 0 0 20px currentColor;
    }
  `];Be([j({type:Object})],ze.prototype,"device",2);ze=Be([Q("light-detail-panel")],ze);let Pe=class extends q{constructor(){super(...arguments),this.device={}}render(){const t=this.device.state,e=ti(this.device,"set_mode"),i=(e==null?void 0:e.modes)||[],s={cool:"制冷",heat:"制热",dry:"除湿",fan_only:"送风",auto:"自动",off:"关闭"},n={cool:"ac_unit",heat:"wb_sunny",dry:"water_drop",fan_only:"air",auto:"autorenew",off:"power_settings_new"};return h`
      <div class="container">
        <div class="section">
          <div class="label">运行模式</div>
          <div class="mode-grid">
            ${i.map(r=>h`
              <div class="mode-btn ${t===r?"active":""}" @click="${()=>e&&pe(this,this.device,e,{hvac_mode:r})}">
                <span class="icon-main material-symbols-outlined">${n[r]||"tune"}</span>
                <span class="mode-name">${s[r]||r}</span>
              </div>
            `)}
          </div>
        </div>
      </div>
    `}};Pe.styles=[J,U`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      color: white;
    }

    .container {
      display: flex;
      flex-direction: column;
      gap: 32px;
      padding: 20px;
    }

    .section {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .label {
      font-size: 14px;
      font-weight: 700;
      opacity: 0.5;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    .mode-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
    }

    .mode-btn {
      padding: 16px 8px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .mode-btn .icon-main { font-size: 24px; opacity: 0.6; }
    .mode-btn .mode-name { font-size: 11px; font-weight: 700; opacity: 0.4; }

    .mode-btn.active {
      background: rgba(0, 229, 255, 0.1);
      border-color: var(--ai-cyan);
    }
    .mode-btn.active .icon-main { opacity: 1; color: var(--ai-cyan); }
    .mode-btn.active .mode-name { opacity: 1; color: var(--ai-cyan); }

    .fan-row {
      display: flex;
      gap: 12px;
    }

    .fan-btn {
      flex: 1;
      padding: 14px;
      background: rgba(255,255,255,0.05);
      border-radius: 12px;
      text-align: center;
      font-size: 13px;
      font-weight: 700;
      opacity: 0.6;
      cursor: pointer;
    }

    .fan-btn.active {
      background: var(--ai-purple);
      opacity: 1;
      box-shadow: 0 4px 12px rgba(179, 136, 255, 0.3);
    }
  `];Be([j({type:Object})],Pe.prototype,"device",2);Pe=Be([Q("climate-detail-panel")],Pe);const $t=1024,Ue=16e3,ls=12e3,cs=`
class PcmCaptureProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const opts = (options && options.processorOptions) || {};
    this._chunkSize = opts.chunkSize || 1024;
    this._waveBins = opts.waveBins || 20;
    this._buffer = new Float32Array(this._chunkSize);
    this._cursor = 0;
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    for (let i = 0; i < channel.length; i++) {
      this._buffer[this._cursor++] = channel[i];
      if (this._cursor >= this._chunkSize) {
        this._flush();
      }
    }
    return true;
  }
  _flush() {
    const frame = this._buffer;
    let sumSq = 0;
    for (let i = 0; i < frame.length; i++) sumSq += frame[i] * frame[i];
    const rms = Math.sqrt(sumSq / frame.length);
    const wave = new Array(this._waveBins);
    const step = Math.floor(frame.length / this._waveBins) || 1;
    for (let i = 0; i < this._waveBins; i++) {
      wave[i] = Math.abs(frame[i * step] || 0);
    }
    const pcm = new Int16Array(frame.length);
    for (let i = 0; i < frame.length; i++) {
      const s = Math.max(-1, Math.min(1, frame[i]));
      pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    this.port.postMessage(
      { type: "frame", rms: rms, wave: wave, pcm16: pcm.buffer },
      [pcm.buffer],
    );
    this._buffer = new Float32Array(this._chunkSize);
    this._cursor = 0;
  }
}
registerProcessor("pcm-capture-processor", PcmCaptureProcessor);
`;let $e=null;function ds(t,e){if($e)return $e;const i=new Blob([t],{type:"application/javascript"});return $e=URL.createObjectURL(i),$e}class ps{constructor(e={},i={}){this._audioCtx=null,this._mediaStream=null,this._inputNode=null,this._workletNode=null,this._legacyProcessor=null,this._isRunning=!1,this._runId=0,this._audioElem=null,this._audioElemHandlers={},this._vadSilenceCount=0,this._hasSpeechStarted=!1,this._stage="idle",this.VAD_SILENCE_THRESHOLD=.015,this.VAD_SILENCE_FRAMES=35,this._sessionId=null,this._sessionWs=null,this._eventsWs=null,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._intentTimeoutTimer=null,this._questionTimer=null,this._announcementPlayed=!1,this._onSessionWsError=()=>{var s,n;this._closingByClient||((n=(s=this._cb).onError)==null||n.call(s,"Gateway 语音通道异常中断"),this._emit("error","Gateway 语音通道异常中断"),this._cleanup())},this._onEventsWsError=()=>{var s,n;this._closingByClient||((n=(s=this._cb).onError)==null||n.call(s,"Gateway 语音事件通道异常中断"),this._emit("error","Gateway 语音事件通道异常中断"),this._cleanup())},this._onGatewaySocketClosed=()=>{var s,n;!this._closingByClient&&this._isRunning&&((n=(s=this._cb).onError)==null||n.call(s,"语音会话已断开"),this._emit("error","语音会话已断开"),this._cleanup())},this._onEventsSocketMessage=s=>{var o,a,l,c,f,m,g,v,d;if(s.data instanceof ArrayBuffer||s.data instanceof Blob)return;let n;try{n=typeof s.data=="string"?JSON.parse(s.data):s.data}catch{return}const r=this._mapIncomingVoiceEvent(n);if(r){if(r.type==="stt_result"){const p=r.text||"";p&&((a=(o=this._cb).onSttResult)==null||a.call(o,p));return}if(r.type==="intent_result"){if(r.owner_question_id){const x=Date.parse(r.owner_question_answer_expires_at||"");this._question=r.owner_question_continue&&!r.owner_question_answered&&x>Date.now()?{id:r.owner_question_id,phase:"answer",expiresAt:Math.min(((l=this._question)==null?void 0:l.expiresAt)??x,x),retryAfterReply:!0}:void 0}r.owner_question_answered&&r.owner_question_id&&((f=(c=this._cb).onOwnerQuestionAnswered)==null||f.call(c,r.owner_question_id));const p=r.reply||"";p&&((g=(m=this._cb).onReply)==null||g.call(m,p)),this._clearIntentTimeout(),this._emit("tts");return}if(r.type==="tts_url"){const p=r.url||"";if(p){const x=this._resolveMediaUrl(p);this._playTts(x)}this._clearIntentTimeout(),this._emit("playing");return}if(r.type==="done"){if(this._doneReceived=!0,this._clearIntentTimeout(),this._audioElem)return;this._finishReply();return}if(r.type==="error"){const p=r.message||"语音管道错误";(d=(v=this._cb).onError)==null||d.call(v,p),this._emit("error",p),this._cleanup()}}},this._options=e,this._cb=i,this._enableLegacyVoiceEventCompat=e.enableLegacyVoiceEventCompat===!0,this._intentTimeoutMs=e.intentTimeoutMs??ls}get isRunning(){return this._isRunning}async start(e){var s,n,r,o,a,l;if(this._isRunning||!e&&((s=this._question)==null?void 0:s.phase)==="announce")return;e??(e=this._currentQuestionId()),e&&(((n=this._question)==null?void 0:n.id)!==e&&(this._question={id:e,phase:"answer"}),this._question.phase="answer",this._question.retryAfterReply=!1),this._answerQuestionId=e;const i=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._vadSilenceCount=0,this._hasSpeechStarted=!1,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._emit("starting");try{const c=this._resolveGatewayBaseUrl(),f=this._resolveScreenToken();if(!f)throw new Error("未检测到 Gateway 会话令牌，请先登录 Gateway");const m=await this._createVoiceSession(c,f,e?{owner_question_id:e,owner_question_mode:"answer"}:{});if(!this._currentRun(i))return;if(e&&((r=this._question)==null?void 0:r.id)===e){const d=Date.parse(m.answer_expires_at||"");Number.isFinite(d)&&(this._question.expiresAt=Math.min(this._question.expiresAt??d,d))}if(this._sessionId=m.session_id||m.sessionId||null,!this._sessionId&&!m.ws_url&&!m.wsUrl)throw new Error("Gateway 未返回 voice session 标识");if(await this._openGatewaySockets(c,m,i),!this._currentRun(i))return;const g=await navigator.mediaDevices.getUserMedia({audio:{sampleRate:Ue,channelCount:1,echoCancellation:!0,noiseSuppression:!0}});if(!this._currentRun(i)){g.getTracks().forEach(d=>d.stop());return}this._mediaStream=g,this._emit("stt"),this._audioCtx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:Ue}),this._inputNode=this._audioCtx.createMediaStreamSource(this._mediaStream);const v=await this._tryAttachWorklet(this._audioCtx,this._inputNode,i);if(!this._currentRun(i))return;v||this._attachLegacyProcessor(this._audioCtx,this._inputNode),e&&(this._questionTimer=setTimeout(()=>{this._currentRun(i)&&this._stage==="stt"&&(this._question=void 0,this._cleanup(),this._emit("idle"))},Math.min(3e4,Math.max(0,(((o=this._question)==null?void 0:o.expiresAt)??Date.now()+3e4)-Date.now()))))}catch(c){if(!this._currentRun(i))return;[400,401,403,404,409,422].includes(c==null?void 0:c.status)&&(this._question=void 0);const f=this._normalizeError(c);(l=(a=this._cb).onError)==null||l.call(a,f),this._emit("error",f),this._cleanup()}}async announce(e,i=!1){var r,o,a,l;if(this._isRunning)return{played:!1,sessionId:""};this._question={id:e,phase:"announce"};const s=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._announcementPlayed=!1;const n=new Promise(c=>{this._announcementDone=c});this._emit("starting"),this._questionTimer=setTimeout(()=>{var c,f;this._currentRun(s)&&((f=(c=this._cb).onError)==null||f.call(c,"问题播放超时，请点击播放问题重试。"),this._emit("error"),this._cleanup())},6e4);try{const c=this._resolveGatewayBaseUrl(),f=await this._createVoiceSession(c,this._resolveScreenToken(),{owner_question_id:e,owner_question_mode:"announce",repeat:i});if(!this._currentRun(s))return n;this._sessionId=f.session_id||f.sessionId||null,(o=(r=this._cb).onReply)==null||o.call(r,f.prompt||"正在播放问题…"),await this._openGatewaySockets(c,f,s)}catch(c){if(!this._currentRun(s))return n;const f=this._normalizeError(c);(l=(a=this._cb).onError)==null||l.call(a,f),this._emit("error",f),this._cleanup()}return n}async askOwnerQuestion(e,i,s){if(this._isRunning)return!1;const n=this.announce(e,i),r=this._question,o=await n;if(!r||this._question!==r)return o.sessionId&&s(o).catch(()=>{console.warn("[Voice] Stopped question delivery receipt unavailable")}),!0;const a=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._emit("starting","正在准备回答…");try{if(o.sessionId&&await s(o,this._abort.signal),!this._currentRun(a)||this._question!==r)return!0;if(!o.played)throw new Error("问题未播放完成，请点击播放问题重试，或使用按钮回答。");return r.phase="answer",this._cleanup(),this.start(),!0}catch(l){if(!this._currentRun(a))return!0;throw this._question=void 0,this._cleanup(),this._emit("error",this._normalizeError(l)),l}}stop(){if(this._question=void 0,!!this._isRunning){if(this._stage!=="stt"){this._emit("idle"),this._cleanup();return}this._stopRecording()}}retainOwnerQuestions(e){this._question&&!e.includes(this._question.id)&&(this._question=void 0,this._cleanup(),this._emit("idle"))}_currentQuestionId(){var e,i;return((e=this._question)==null?void 0:e.expiresAt)!==void 0&&this._question.expiresAt<=Date.now()&&(this._question=void 0),((i=this._question)==null?void 0:i.phase)==="answer"?this._question.id:void 0}_currentRun(e){return this._isRunning&&this._runId===e}async _tryAttachWorklet(e,i,s=this._runId){if(!e.audioWorklet)return!1;try{const n=ds(cs,"pcm");if(await e.audioWorklet.addModule(n),!this._currentRun(s))return!1;const r=new AudioWorkletNode(e,"pcm-capture-processor",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],processorOptions:{chunkSize:$t,waveBins:20}});return r.port.onmessage=o=>{this._currentRun(s)&&this._onAudioFrame(o.data)},i.connect(r),this._workletNode=r,!0}catch(n){return console.warn("[VoicePipeline] AudioWorklet 不可用，回退 ScriptProcessor:",n),!1}}_attachLegacyProcessor(e,i){const s=this._runId,n=e.createScriptProcessor($t,1,1);n.onaudioprocess=r=>{if(!this._currentRun(s))return;const o=r.inputBuffer.getChannelData(0);let a=0;for(let g=0;g<o.length;g++)a+=o[g]*o[g];const l=Math.sqrt(a/o.length),c=[],f=Math.floor(o.length/20)||1;for(let g=0;g<20;g++)c.push(Math.abs(o[g*f]||0));const m=new Int16Array(o.length);for(let g=0;g<o.length;g++){const v=Math.max(-1,Math.min(1,o[g]));m[g]=v<0?v*32768:v*32767}this._onAudioFrame({type:"frame",rms:l,wave:c,pcm16:m.buffer})},i.connect(n),n.connect(e.destination),this._legacyProcessor=n}_onAudioFrame(e){var i;if(this._isRunning&&(e==null?void 0:e.type)==="frame"){if(this._cb.onWaveData&&Array.isArray(e.wave)&&this._cb.onWaveData(e.wave),e.rms>=this.VAD_SILENCE_THRESHOLD)this._hasSpeechStarted=!0,this._vadSilenceCount=0;else if(this._hasSpeechStarted){if(this._vadSilenceCount++,this._vadSilenceCount>this.VAD_SILENCE_FRAMES){this._stopRecording();return}}else return;if(((i=this._sessionWs)==null?void 0:i.readyState)===WebSocket.OPEN&&e.pcm16)try{this._sessionWs.send(e.pcm16)}catch{}}}_stopRecording(){var e;if(this._isRunning){if(this._recordingCommitted=!0,this._teardownAudioGraph(),((e=this._sessionWs)==null?void 0:e.readyState)===WebSocket.OPEN){try{this._sessionWs.send(JSON.stringify({type:"input_audio_buffer.commit"}))}catch{}try{this._sessionWs.send(new ArrayBuffer(0))}catch{}}this._emit("intent"),this._armIntentTimeout()}}_armIntentTimeout(){this._clearIntentTimeout(),this._intentTimeoutMs>0&&(this._intentTimeoutTimer=setTimeout(()=>{var i,s;if(!this._isRunning)return;const e=this._answerQuestionId?"语音等待超时，请查看这条建议的处理结果。":"AI 响应超时";(s=(i=this._cb).onError)==null||s.call(i,e),this._emit("error",e),this._cleanup()},this._intentTimeoutMs))}_clearIntentTimeout(){this._intentTimeoutTimer!==null&&(clearTimeout(this._intentTimeoutTimer),this._intentTimeoutTimer=null)}_teardownAudioGraph(){if(this._workletNode){try{this._workletNode.port.onmessage=null,this._workletNode.disconnect()}catch{}this._workletNode=null}if(this._legacyProcessor){try{this._legacyProcessor.disconnect(),this._legacyProcessor.onaudioprocess=null}catch{}this._legacyProcessor=null}if(this._inputNode){try{this._inputNode.disconnect()}catch{}this._inputNode=null}if(this._audioCtx){const e=this._audioCtx;this._audioCtx=null,e.close().catch(()=>{})}this._mediaStream&&(this._mediaStream.getTracks().forEach(e=>{try{e.stop()}catch{}}),this._mediaStream=null)}_resolveGatewayBaseUrl(){var i;const e=(i=this._options.gatewayBaseUrl)==null?void 0:i.trim();return e?e.replace(/\/$/,""):window.location.origin}_resolveScreenToken(){var e;return((e=this._options.screenToken)==null?void 0:e.trim())||localStorage.getItem("screen_token")||""}_buildAuthHeaders(e){return{"Content-Type":"application/json",Authorization:`Bearer ${e}`}}async _createVoiceSession(e,i,s={}){var o;const n=await fetch(`${e}/api/v1/voice/session`,{method:"POST",headers:this._buildAuthHeaders(i),body:JSON.stringify({sample_rate:Ue,audio_format:"pcm16",...s}),signal:(o=this._abort)==null?void 0:o.signal});let r={};try{r=await n.json()}catch{}if(!n.ok){const a=(r==null?void 0:r.error)||n.statusText;throw Object.assign(new Error(`Gateway 语音会话创建失败 (${n.status}): ${a||"unknown error"}`),{status:n.status})}return r}async _openGatewaySockets(e,i,s=this._runId){var w,A;const n=this._toWsBase(e),r=i.ws_url||i.wsUrl||`${n}/api/v1/voice/session?session_id=${encodeURIComponent(this._sessionId||"")}`,o=i.events_ws_url||i.eventsWsUrl||`${n}/api/v1/events?topic=voice&session_id=${encodeURIComponent(this._sessionId||"")}`,a=this._sessionWs=new WebSocket(r),l=this._eventsWs=new WebSocket(o);a.binaryType="arraybuffer";let c=a.readyState===WebSocket.OPEN;const f=T=>I=>{this._currentRun(s)&&T(I)},m=f(()=>{c=!0}),g=f(()=>{var T;if(!(this._closingByClient||!this._isRunning)){if(c&&(this._recordingCommitted||this._doneReceived||this._audioElem!==null||((T=this._question)==null?void 0:T.phase)==="announce")){this._sessionWs===a&&(this._sessionWs=null);return}this._onGatewaySocketClosed()}}),v=f(()=>{if(!(this._closingByClient||!this._isRunning)){if(this._doneReceived&&this._audioElem!==null){this._eventsWs===l&&(this._eventsWs=null);return}this._onGatewaySocketClosed()}}),d=f(this._onSessionWsError),p=f(this._onEventsWsError),x=f(this._onEventsSocketMessage);a.addEventListener("open",m),a.addEventListener("close",g),a.addEventListener("error",d),l.addEventListener("message",x),l.addEventListener("close",v),l.addEventListener("error",p),this._socketCleanup=()=>{a.removeEventListener("open",m),a.removeEventListener("close",g),a.removeEventListener("error",d),l.removeEventListener("message",x),l.removeEventListener("close",v),l.removeEventListener("error",p)},await Promise.all([this._waitSocketOpen(a,"voice session",(w=this._abort)==null?void 0:w.signal),this._waitSocketOpen(l,"voice events",(A=this._abort)==null?void 0:A.signal)])}_mapIncomingVoiceEvent(e){var s,n,r,o,a,l,c,f,m,g,v,d;const i=String((e==null?void 0:e.type)||(e==null?void 0:e.event)||(e==null?void 0:e.name)||"").trim();return i==="stt_result"?{type:"stt_result",text:(e==null?void 0:e.text)||((s=e==null?void 0:e.result)==null?void 0:s.text)||((r=(n=e==null?void 0:e.data)==null?void 0:n.stt_output)==null?void 0:r.text)||((o=e==null?void 0:e.data)==null?void 0:o.text)||""}:i==="intent_result"?{type:"intent_result",owner_question_id:e==null?void 0:e.owner_question_id,owner_question_answered:(e==null?void 0:e.owner_question_answered)===!0,owner_question_continue:(e==null?void 0:e.owner_question_continue)===!0,owner_question_answer_expires_at:e==null?void 0:e.owner_question_answer_expires_at,reply:(e==null?void 0:e.reply)||(e==null?void 0:e.text)||((a=e==null?void 0:e.result)==null?void 0:a.reply)||((g=(m=(f=(c=(l=e==null?void 0:e.data)==null?void 0:l.intent_output)==null?void 0:c.response)==null?void 0:f.speech)==null?void 0:m.plain)==null?void 0:g.speech)||""}:i==="tts_url"?{type:"tts_url",url:(e==null?void 0:e.url)||(e==null?void 0:e.audio_url)||((d=(v=e==null?void 0:e.data)==null?void 0:v.tts_output)==null?void 0:d.url)||""}:i==="done"?{type:"done"}:i==="error"?{type:"error",message:(e==null?void 0:e.message)||(e==null?void 0:e.error)||"语音管道错误"}:this._mapLegacyVoiceEvent(e,i)}_mapLegacyVoiceEvent(e,i){var s,n,r,o,a,l,c,f,m,g,v,d;return this._enableLegacyVoiceEventCompat?i==="stt-end"||i==="transcript_final"?{type:"stt_result",text:(e==null?void 0:e.text)||((s=e==null?void 0:e.result)==null?void 0:s.text)||((r=(n=e==null?void 0:e.data)==null?void 0:n.stt_output)==null?void 0:r.text)||((o=e==null?void 0:e.data)==null?void 0:o.text)||"",legacy_type:i}:i==="intent-end"||i==="reply"?{type:"intent_result",reply:(e==null?void 0:e.reply)||(e==null?void 0:e.text)||((a=e==null?void 0:e.result)==null?void 0:a.reply)||((g=(m=(f=(c=(l=e==null?void 0:e.data)==null?void 0:l.intent_output)==null?void 0:c.response)==null?void 0:f.speech)==null?void 0:m.plain)==null?void 0:g.speech)||"",legacy_type:i}:i==="tts-end"||i==="audio_url"?{type:"tts_url",url:(e==null?void 0:e.url)||(e==null?void 0:e.audio_url)||((d=(v=e==null?void 0:e.data)==null?void 0:v.tts_output)==null?void 0:d.url)||"",legacy_type:i}:i==="pipeline_end"||i==="session_end"?{type:"done",legacy_type:i}:null:null}_resolveMediaUrl(e){if(/^https?:\/\//i.test(e))return e;const i=this._resolveGatewayBaseUrl();return e.startsWith("/")?`${i}${e}`:`${i}/${e}`}_playTts(e){this._releaseAudioElem();const i=new Audio(e),s=this._runId,n=()=>{!this._currentRun(s)||this._audioElem!==i||(this._announcementPlayed=!0,this._finishReply())},r=()=>{var o,a;!this._currentRun(s)||this._audioElem!==i||(this._announcementDone?((a=(o=this._cb).onError)==null||a.call(o,"问题未播放成功，请点击播放问题重试，或使用按钮回答。"),this._emit("error")):this._emit("idle"),this._cleanup())};i.addEventListener("ended",n),i.addEventListener("error",r),this._audioElem=i,this._audioElemHandlers={ended:n,error:r},i.play().catch(r)}_finishReply(){var i;const e=((i=this._question)==null?void 0:i.retryAfterReply)&&this._currentQuestionId();this._cleanup(),e?this.start():this._emit("idle")}_releaseAudioElem(){const e=this._audioElem;if(e){try{e.pause()}catch{}this._audioElemHandlers.ended&&e.removeEventListener("ended",this._audioElemHandlers.ended),this._audioElemHandlers.error&&e.removeEventListener("error",this._audioElemHandlers.error);try{e.src="",e.load()}catch{}this._audioElem=null,this._audioElemHandlers={}}}_emit(e,i){var s,n;this._stage=e,(n=(s=this._cb).onStageChange)==null||n.call(s,e,i)}_cleanup(){var e,i,s;if(this._runId++,(e=this._abort)==null||e.abort(),this._abort=void 0,(i=this._announcementDone)==null||i.call(this,{played:this._announcementPlayed,sessionId:this._sessionId||""}),this._announcementDone=void 0,this._questionTimer!==null&&clearTimeout(this._questionTimer),this._questionTimer=null,this._isRunning=!1,this._closingByClient=!0,this._recordingCommitted=!1,this._doneReceived=!1,this._stage="idle",this._hasSpeechStarted=!1,this._clearIntentTimeout(),(s=this._socketCleanup)==null||s.call(this),this._socketCleanup=void 0,this._sessionWs&&this._sessionWs.readyState<2)try{this._sessionWs.close(1e3,"client_cleanup")}catch{}if(this._eventsWs&&this._eventsWs.readyState<2)try{this._eventsWs.close(1e3,"client_cleanup")}catch{}this._sessionWs=null,this._eventsWs=null,this._sessionId=null,this._answerQuestionId=void 0,this._teardownAudioGraph(),this._releaseAudioElem()}_toWsBase(e){return e.startsWith("https://")?`wss://${e.slice(8)}`:e.startsWith("http://")?`ws://${e.slice(7)}`:e}_waitSocketOpen(e,i,s){return new Promise((n,r)=>{if(e.readyState===WebSocket.OPEN){n();return}if(s!=null&&s.aborted||e.readyState>=2){r(new Error(`${i} 已关闭`));return}const o=()=>{c(),n()},a=()=>{c(),r(new Error(`${i} 连接失败`))},l=()=>{c(),r(new Error(`${i} 已关闭`))},c=()=>{e.removeEventListener("open",o),e.removeEventListener("error",a),e.removeEventListener("close",l),s==null||s.removeEventListener("abort",l)};e.addEventListener("open",o),e.addEventListener("error",a),e.addEventListener("close",l),s==null||s.addEventListener("abort",l,{once:!0})})}_normalizeError(e){const i=(e==null?void 0:e.name)||"",s=(e==null?void 0:e.message)||String(e||"未知错误");return i==="NotAllowedError"||/permission/i.test(s)?"请允许浏览器使用麦克风":i==="NotFoundError"?"未检测到可用麦克风设备":i==="NotReadableError"?"麦克风被其他应用占用":`语音链路错误: ${s}`}}function us(t){var e,i,s;return t?h`
    <div class="action-notice ${t.tone}" role="status" aria-live="polite">
      <div>${t.text}</div>
      ${t.receipt||t.request?h`
        <details class="receipt-engineering">
          <summary>工程视图</summary>
          <dl>
            <dt>request_id</dt>
            <dd>${((e=t.receipt)==null?void 0:e.requestId)||((i=t.request)==null?void 0:i.requestId)}</dd>
            ${t.receipt?h`
              <dt>transaction_id</dt><dd>${t.receipt.transactionId}</dd>
              <dt>effect_status</dt><dd>${t.receipt.effectStatus}</dd>
              <dt>reason</dt><dd>${t.receipt.reason||"未提供"}</dd>
              <dt>stage</dt><dd>${t.receipt.stage||"未提供"}</dd>
            `:h`
              <dt>entity_id</dt><dd>${(s=t.request)==null?void 0:s.entityId}</dd>
              <dt>result</dt><dd>unknown</dd>
            `}
          </dl>
        </details>
      `:""}
    </div>
  `:""}function hs(t){return t?h`
    <div style="position:absolute; bottom:130px; left:50%; transform:translateX(-50%); width:90%; background:linear-gradient(90deg, var(--ai-purple), var(--ai-cyan)); padding:20px 40px; border-radius:32px; box-shadow:0 15px 50px rgba(0,229,255,0.3); animation:slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); display:flex; align-items:center; gap:20px;">
      <span class="icon-main" style="color:white; font-size:32px;">auto_awesome</span>
      <span style="font-size:18px; font-weight:800; color:white;">${t}</span>
    </div>
  `:""}function fs(t,e,i){return t?h`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="关键视觉事件弹层">
      <div class="critical-card">
        <div class="critical-header">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="pulse-dot" style="background:#ff5252;"></span>
            <span style="font-weight:900; color:#ff5252; letter-spacing:1px; font-size:12px;">关键视觉事件</span>
          </div>
          <div class="critical-time" style="font-size:12px; opacity:0.4; font-weight:700;">
            ${new Date(t.time*1e3).toLocaleTimeString()}
          </div>
        </div>
        <div class="critical-camera-name" style="margin: 12px 0; font-size:18px; font-weight:800; display:flex; align-items:center; gap:8px;">
          <span class="icon-main" style="font-size:24px; opacity:0.5;">videocam</span>
          ${t.camera_name}
        </div>
        <div class="critical-snapshot-box" style="width:100%; border-radius:24px; overflow:hidden; position:relative; aspect-ratio:16/9; background:#000;">
          <img src="${e}${t.snapshot}" style="width:100%; height:100%; object-fit:cover;" alt="关键事件截图">
          <div class="snapshot-label" style="position:absolute; bottom:16px; left:16px; background:rgba(0,0,0,0.6); padding:6px 12px; border-radius:8px; font-size:11px; font-weight:700; backdrop-filter:blur(10px);">检测到人员停留</div>
        </div>
        <div class="critical-ai-insight" style="margin-top:20px; padding:20px; background:rgba(179,136,255,0.08); border-radius:20px; border:1px solid rgba(179,136,255,0.15); display:flex; gap:16px; align-items:flex-start;">
          <span class="icon-main" style="color:var(--ai-purple); font-size:32px;">psychology</span>
          <div style="flex:1;">
            <div style="font-size:10px; opacity:0.5; font-weight:900; margin-bottom:6px; letter-spacing:1px;">AI 洞察</div>
            <div style="font-size:14px; font-weight:600; line-height:1.6; color:rgba(255,255,255,0.9);">
              网关回流了门口视觉事件，置信度 ${Math.round(t.score*100)}%。中控屏只负责展示，不补造 Presence、候选或设备状态。
            </div>
          </div>
        </div>
        <div class="critical-actions" style="margin-top:24px; display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <button class="critical-btn secondary"
            style="padding:18px; border-radius:16px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.05); color:white; font-weight:800; font-size:15px; cursor:pointer;"
            @click="${i}">忽略此事件</button>
          <button class="critical-btn primary"
            style="padding:18px; border-radius:16px; border:none; background:var(--ai-purple); color:white; font-weight:800; font-size:15px; cursor:pointer; box-shadow:0 8px 24px rgba(179,136,255,0.3);"
            @click="${i}">知道了</button>
        </div>
      </div>
    </div>
  `:""}function ms(t,e,i,s,n,r,o){return t?h`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="设备控制确认" @click="${r}">
      <div class="confirmation-card" @click="${a=>a.stopPropagation()}">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:16px;">
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="confirmation-chip">
              <span class="icon-main" style="font-size:16px;">verified_user</span>
              ${i(t.challenge.riskLevel)}
            </div>
            <div>
              <div style="font-size:20px; font-weight:900; color:var(--t-text);">该操作需要主人确认</div>
              <div style="font-size:13px; line-height:1.6; color:var(--t-text-sec); margin-top:8px;">
                ${s(t.entityId)}
                将执行“${n(t.detail)}”。
                中控屏不会重发命令，确认后只向网关提交一次确认请求。
              </div>
            </div>
          </div>
          <button
            style="width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,0.05); color:white; cursor:pointer;"
            ?disabled="${e}"
            @click="${r}"
          >
            <span class="icon-main">close</span>
          </button>
        </div>
        <div style="margin-top:18px; padding:14px 16px; border-radius:18px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06);">
          <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec);">
            <span>设备</span>
            <span style="font-weight:800; color:var(--t-text);">${t.entityId}</span>
          </div>
          <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec); margin-top:10px;">
            <span>确认单号</span>
            <span style="font-weight:800; color:var(--t-text);">${t.challenge.claimId}</span>
          </div>
          ${t.challenge.expiresAt?h`
            <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec); margin-top:10px;">
              <span>有效期</span>
              <span style="font-weight:800; color:var(--t-text);">${t.challenge.expiresAt}</span>
            </div>
          `:""}
        </div>
        <div class="confirmation-actions">
          <button class="confirmation-btn" ?disabled="${e}" @click="${r}">取消</button>
          <button class="confirmation-btn primary" ?disabled="${e}" @click="${o}">
            ${e?"确认中...":"确认执行"}
          </button>
        </div>
      </div>
    </div>
  `:""}function vs(t,e){return t?h`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="设备详情控制面板" @click="${e}">
      <div class="detail-card" @click="${i=>i.stopPropagation()}">
        <div class="detail-header">
          <div style="display:flex; align-items:center; gap:16px;">
            <div class="icon-box" style="width:48px; height:48px; border-radius:14px; background:rgba(255,255,255,0.05); display:flex; align-items:center; justify-content:center;">
              <span class="icon-main" style="font-size:24px;">
                ${t.type==="light"?"lightbulb":"ac_unit"}
              </span>
            </div>
            <div>
              <div style="font-size:10px; opacity:0.45; font-weight:900; letter-spacing:1px; margin-bottom:4px;">设备详情控制面板</div>
              <div style="font-size:18px; font-weight:800;">${t.name}</div>
              <div style="font-size:12px; opacity:0.4;">${t.room}</div>
            </div>
          </div>
          <button
            style="width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,0.05); color:white; cursor:pointer;"
            @click="${e}"
          >
            <span class="icon-main">close</span>
          </button>
        </div>
        <div class="detail-content" style="margin-top:24px;">
          ${t.type==="light"?h`
            <light-detail-panel .device="${t}"></light-detail-panel>
          `:t.type==="climate"?h`
            <climate-detail-panel .device="${t}"></climate-detail-panel>
          `:""}
        </div>
      </div>
    </div>
  `:""}const C={bulb:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V18h6v-1.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z"/></svg>',ac:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="10" rx="3"/><path d="M6 19c1.5-1 1.5-3 0-4M12 19c1.5-1 1.5-3 0-4M18 19c1.5-1 1.5-3 0-4"/></svg>',curtain:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 4h18M5 4v16M9 4c0 6-2 10-4 12M19 4v16M15 4c0 6 2 10 4 12"/></svg>',tv:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',fan:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><path d="M12 10V4a4 4 0 0 1 4 4c0 1.5-1 2-4 2Zm2 2h6a4 4 0 0 1-4 4c-1.5 0-2-1-2-4Zm-2 2v6a4 4 0 0 1-4-4c0-1.5 1-2 4-2Zm-2-2H4a4 4 0 0 1 4-4c1.5 0 2 1 2 4Z"/></svg>',lock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',plug:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-6 6v4"/></svg>',spark:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z"/></svg>',speaker:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1"/></svg>',play:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7-12-7Z"/></svg>',pause:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',prev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6V6Zm3.5 6 8.5 6V6l-8.5 6Z"/></svg>',next:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2V6ZM6 18l8.5-6L6 6v12Z"/></svg>',shuffle:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',timer:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/></svg>',settings:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>',sensor:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"/></svg>',vacuum:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3"/></svg>'};function kt(){return{rooms:[{id:"living",name:"客厅",occ:!0,temp:24.5,hum:48},{id:"master",name:"主卧",occ:!0,temp:23.8,hum:50},{id:"second",name:"次卧",occ:!1,temp:24,hum:47},{id:"study",name:"书房",occ:!1,temp:24.2,hum:45},{id:"kitchen",name:"餐厨",occ:!1,temp:25.1,hum:52},{id:"bath",name:"卫生间",occ:!1,temp:24.8,hum:62},{id:"balcony",name:"阳台",occ:!1,temp:22.6,hum:55}],devs:[{id:"l_main",room:"living",name:"客厅主灯",type:"light",on:!0,bri:76,ct:4e3,dimmable:!0,supportsCt:!0,fav:!0},{id:"l_strip",room:"living",name:"沙发灯带",type:"light",on:!0,bri:45,ct:3e3,dimmable:!0,supportsCt:!0,fav:!0},{id:"l_spot",room:"living",name:"电视射灯",type:"light",on:!1,bri:60,ct:3500,dimmable:!0,supportsCt:!0},{id:"l_ac",room:"living",name:"客厅空调",type:"ac",on:!0,temp:25,mode:"制冷",fav:!0},{id:"l_cur",room:"living",name:"客厅纱帘",type:"curtain",on:!0,pos:70,fav:!0},{id:"l_tv",room:"living",name:"客厅电视",type:"tv",on:!1,sub:"待机"},{id:"l_air",room:"living",name:"新风净化器",type:"fan",on:!0,sub:"静音 · PM2.5 18"},{id:"l_lock",room:"living",name:"入户门锁",type:"lock",on:!0,sub:"已上锁 · 电量 86%",fav:!0},{id:"m_main",room:"master",name:"主卧吸顶灯",type:"light",on:!1,bri:70,ct:3500,dimmable:!1,supportsCt:!1},{id:"m_bed",room:"master",name:"床头壁灯",type:"light",on:!0,bri:28,ct:2700,dimmable:!1,supportsCt:!1,fav:!0},{id:"m_ac",room:"master",name:"主卧空调",type:"ac",on:!0,temp:24,mode:"睡眠",fav:!0},{id:"m_cur",room:"master",name:"主卧遮光帘",type:"curtain",on:!1,pos:0,fav:!0},{id:"s_main",room:"second",name:"次卧主灯",type:"light",on:!1,bri:80,ct:4e3,dimmable:!0,supportsCt:!0},{id:"s_ac",room:"second",name:"次卧空调",type:"ac",on:!1,temp:25,mode:"制冷"},{id:"s_cur",room:"second",name:"次卧窗帘",type:"curtain",on:!0,pos:100},{id:"st_lamp",room:"study",name:"书桌护眼灯",type:"light",on:!1,bri:85,ct:4500,dimmable:!0,supportsCt:!0},{id:"st_ac",room:"study",name:"书房空调",type:"ac",on:!1,temp:25,mode:"制冷"},{id:"st_plug",room:"study",name:"显示器插座",type:"plug",on:!0,sub:"功率 42W"},{id:"k_main",room:"kitchen",name:"餐厅吊灯",type:"light",on:!0,bri:65,ct:3e3,dimmable:!0,supportsCt:!0},{id:"k_cook",room:"kitchen",name:"操作台灯",type:"light",on:!1,bri:90,ct:4500,dimmable:!0,supportsCt:!0},{id:"k_Dish",room:"kitchen",name:"洗碗机",type:"plug",on:!1,sub:"已待机"},{id:"b_light",room:"bath",name:"镜前灯",type:"light",on:!1,bri:80,ct:4e3,dimmable:!1,supportsCt:!1},{id:"b_heat",room:"bath",name:"浴霸换气",type:"fan",on:!1,sub:"关闭",offline:!0},{id:"ba_light",room:"balcony",name:"阳台吸顶灯",type:"light",on:!1,bri:75,ct:4e3,dimmable:!1,supportsCt:!1},{id:"ba_win",room:"balcony",name:"电动晾衣架",type:"curtain",on:!0,pos:50}],scenes:[{id:"home",name:"回家",desc:"客厅开灯 · 空调 25° · 纱帘打开",room:"all"},{id:"away",name:"离家",desc:"全屋关灯 · 关闭空调 · 检查门窗",room:"all"},{id:"movie",name:"观影",desc:"主灯关闭 · 灯带 25% · 纱帘合上",room:"all"},{id:"sleep",name:"睡眠",desc:"主卧床头 15% · 遮光帘关闭 · 24°",room:"all"},{id:"night",name:"起夜",desc:"走廊与床头微光 12%",room:"all"},{id:"alloff",name:"全屋关灯",desc:"按住 1 秒确认执行",room:"all",hold:!0}],music:{linked:!0,source:"中控屏本机扬声器 · 内置环境音源",playing:!1,shuffle:!1,sleepMin:0,ducked:!1,receipt:null,playlistId:"jazz",trackIdx:0,pos:84,dur:228,masterVol:38,engineMode:"local_synth",streamUrl:"https://ice2.somafm.com/lush-128-mp3",searchQuery:"周杰伦",searching:!1,searchStatus:"无需厂家中转：输入歌手/歌名或对小智说「帮我播放周杰伦的晴天」即可直连在线曲库播放",haMediaEntities:[],selectedHaMediaId:"",zones:[{room:"screen",name:"中控屏本机扬声器",joined:!0,vol:38,online:!0}],playlists:[{id:"jazz",name:"傍晚爵士 · 暖光",desc:"慵懒萨克斯与钢琴 · 适合客厅与晚餐",color:"linear-gradient(135deg,#7C8CFF,#38D5F5)",tag:"JAZZ LOUNGE",tracks:[{t:"Blue in Green (Remastered)",a:"Miles Davis · Bill Evans",dur:228},{t:"Autumn Leaves · Live at Tokyo",a:"Chet Baker Quartet",dur:264},{t:"Waltz for Debby",a:"Bill Evans Trio",dur:242}]},{id:"morning",name:"清晨咖啡 · 轻快原声",desc:"木吉他与轻鼓点 · 唤醒全屋",color:"linear-gradient(135deg,#FFB547,#FF7B7B)",tag:"MORNING CAFE",tracks:[{t:"Sunday Coffee & Sunlight",a:"Norah & Acoustic Trio",dur:198},{t:"Bossa Nova Breeze",a:"Antonio Carlos",dur:215}]},{id:"focus",name:"书房专注 · 纯音乐",desc:"低干扰钢琴与环境弦乐",color:"linear-gradient(135deg,#4CD7B0,#38D5F5)",tag:"DEEP FOCUS",tracks:[{t:"Nuvole Bianche",a:"Ludovico Einaudi",dur:340},{t:"On the Nature of Daylight",a:"Max Richter",dur:372}]},{id:"sleep",name:"助眠白噪音 · 雨夜",desc:"细雨屋檐与远雷 · 可配合 30 分钟定时",color:"linear-gradient(135deg,#5B6CF0,#1E2F4D)",tag:"SLEEP SOUND",tracks:[{t:"森林细雨与壁炉微光",a:"SmartAgent Ambient",dur:600},{t:"海岸潮汐 · 低频放松",a:"SmartAgent Ambient",dur:600}]}]},questions:[{q:"你最近 4 天都在 23:15 左右关掉客厅主灯，以后需要我到点自动调暗吗？",eff:"已记住：每晚 23:15 自动调暗客厅主灯"},{q:"刚才把主卧空调从 26° 调到了 24°，要把 24° 设为睡眠默认温度吗？",eff:"已更新：主卧睡眠默认 24°"}],feed:{txt:"客厅有人且光线偏暗，已把沙发灯带调到 45%，未打扰主卧。",undone:!1,muted:!1}}}function Ae(t){const e=Math.max(0,Math.floor(t));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function ve(t){return t.offline?t.type==="sensor"?"传感器离线":"设备离线 · 请检查电源":t.type==="sensor"?t.sub&&t.sub.trim()?t.sub:t.on?"已触发 · 活跃":"正常 · 待命":t.type==="vacuum"?t.sub&&t.sub.trim()?t.sub:t.on?"正在清扫":"已回充待命":t.on?t.type==="light"?t.dimmable?t.supportsCt?`亮度 ${t.bri??70}% · ${t.ct??4e3}K`:`亮度 ${t.bri??70}%`:"已开启":t.type==="ac"?`${t.mode??"制冷"} · ${t.temp??25}°`:t.type==="curtain"?`开启 ${t.pos??100}%`:t.sub||"开启中":t.type==="curtain"?"已关闭 · 0%":t.sub==="状态待回读"?"状态待回读":"已关闭"}function ke(t){const e=String(t||"").trim().toLowerCase();return e==="ke_ting"||e==="客厅"||e==="living"?"living":e==="zhu_wo"||e==="主卧"||e==="master"?"master":e==="ci_wo"||e==="次卧"||e==="second"?"second":e==="shu_fang"||e==="书房"||e==="study"?"study":e==="chu_fang"||e==="厨房"||e==="餐厨"||e==="kitchen"?"kitchen":e==="can_ting"||e==="餐厅"||e==="dining"?"dining":e==="xuan_guan"||e==="玄关"||e==="entry"?"entry":e==="wo_shi"||e==="卧室"||e==="bedroom"?"bedroom":e==="chu_wu_shi"||e==="储物室"||e==="storage"?"storage":e.includes("卫生间")||e.includes("卫浴")||e==="bath"?"bath":e.includes("阳台")||e==="balcony"?"balcony":e||"living"}function gs(t){var i,s;const e=Number(((i=t==null?void 0:t.attributes)==null?void 0:i.temperature)??((s=t==null?void 0:t.attributes)==null?void 0:s.current_temperature));return Number.isFinite(e)?e:void 0}function bs(t,e){return e?"设备离线":t==="locked"?"已上锁":t==="unlocked"?"已解锁":"状态未知"}function xs(t,e){return!t||typeof t!="object"?e:(Array.isArray(t.items)?t.items:[]).map(s=>({id:String(s.question_id||s.id||""),decisionId:String(s.decision_id||""),q:String(s.prompt||s.question||s.title||""),eff:"已提交回答至 SmartAgent 网关。"}))}function ys(t,e,i,s,n,r,o,a){var I,z,O,R;const l=Array.isArray(e)?e.filter(u=>u&&(u.managed||u.in_sa||u.in_smartagent)):[],c=[],f=new Set,m=new Map,g=Array.isArray(t)?t:[],v=(u,...S)=>{m.set(u.toLowerCase(),u);for(const M of S){const F=String(M||"").trim().toLowerCase();F&&m.set(F,u)}},d=u=>{const S=[u==null?void 0:u.space_id,u==null?void 0:u.room_id,u==null?void 0:u.ha_area_id,u==null?void 0:u.area_id,u==null?void 0:u.room,u==null?void 0:u.area];for(const F of S){const E=String(F||"").trim().toLowerCase();if(!E)continue;const H=m.get(E);if(H)return H;const N=ke(E),G=m.get(N.toLowerCase());if(G)return G}const M=String((u==null?void 0:u.room)||(u==null?void 0:u.area)||(u==null?void 0:u.space_id)||(u==null?void 0:u.ha_area_id)||"").trim();return M?ke(M):"unassigned"};for(const u of g){const S=String((u==null?void 0:u.name)||(u==null?void 0:u.id)||"").trim();if((!S||S==="默认房间"||(u==null?void 0:u.id)==="mo_ren_fang_jian")&&!l.some(P=>(P.room||P.area)===S||P.ha_area_id===(u==null?void 0:u.id)))continue;const M=ke((u==null?void 0:u.id)||S);if(v(M,u==null?void 0:u.id,u==null?void 0:u.ha_area_id,u==null?void 0:u.area_id,S,ke(S)),f.has(M))continue;f.add(M);const F=Array.isArray(e)?e.filter(k=>d(k)===M):[];let E,H;for(const k of F){const P=String((k==null?void 0:k.entity_id)||""),ie=Number(k==null?void 0:k.state);Number.isFinite(ie)&&(P.includes("temperature")||(k==null?void 0:k.device_class)==="temperature"?E=Math.round(ie*10)/10:(P.includes("humidity")||(k==null?void 0:k.device_class)==="humidity")&&(H=Math.round(ie)))}const N=F.some(k=>String(k==null?void 0:k.domain)==="binary_sensor"&&(String(k==null?void 0:k.entity_id).includes("occupancy")||String(k==null?void 0:k.entity_id).includes("ren_ti")||(k==null?void 0:k.device_class)==="occupancy"||(k==null?void 0:k.device_class)==="motion")&&String(k==null?void 0:k.state).toLowerCase()==="on"),G=(u==null?void 0:u.presence_state)==="occupied"||(u==null?void 0:u.occupancy_state)==="occupied"||N;c.push({id:M,gatewaySpaceId:String((u==null?void 0:u.id)||S),name:S,occ:G,temp:E,hum:H})}for(const u of l){const S=d(u);if(!f.has(S)){const M=String((u==null?void 0:u.room)||(u==null?void 0:u.area)||"").trim()||(S==="unassigned"?"未分配":S);f.add(S),v(S,M,u==null?void 0:u.space_id,u==null?void 0:u.ha_area_id),c.push({id:S,gatewaySpaceId:String((u==null?void 0:u.space_id)||(u==null?void 0:u.ha_area_id)||M),name:M,occ:!1})}}c.sort((u,S)=>{if(u.id==="unassigned")return 1;if(S.id==="unassigned")return-1;const M=["living","master","second","kitchen","dining","entry","bedroom","storage"],F=M.indexOf(u.id),E=M.indexOf(S.id);return(F===-1?99:F)-(E===-1?99:E)});const p=[];for(const u of l){const S=String((u==null?void 0:u.entity_id)||(u==null?void 0:u.id)||"").trim();if(!S)continue;const M=String((u==null?void 0:u.domain)||S.split(".")[0]||"").toLowerCase();if(M==="sensor"&&(S.endsWith("_temperature")||S.endsWith("_humidity")||S.endsWith("_illuminance")))continue;const F=d(u),E=String((u==null?void 0:u.state)??"unknown").toLowerCase(),H=(u==null?void 0:u.available)===!1||E==="unavailable",N=M==="lock"?E==="locked":!["off","unavailable","unknown","closed","idle","standby","docked","unlocked"].includes(E),G=String((u==null?void 0:u.name)||(u==null?void 0:u.friendly_name)||S).trim();let k="plug",P,ie,et,tt=!1,it=!1,st,nt,rt;if(M==="light"||M==="switch"&&G.includes("灯")){k="light";const ot=((I=u==null?void 0:u.attributes)==null?void 0:I.brightness)??(u==null?void 0:u.brightness);tt=Lt(u,M),it=Ft(u,M),ie=typeof ot=="number"?Math.round(ot/255*100):N?80:50,et=((z=u==null?void 0:u.attributes)==null?void 0:z.color_temp_kelvin)||3500,E==="unknown"?P="状态待回读":P=N?"已开启":"已关闭"}else M==="climate"?(k="ac",st=gs(u),nt=E==="heat"?"制热":E==="dry"?"除湿":"制冷"):M==="cover"?(k="curtain",rt=typeof((O=u==null?void 0:u.attributes)==null?void 0:O.current_position)=="number"?u.attributes.current_position:N?100:0):M==="fan"?(k="fan",P=H?"设备离线":N?"运行中":"已关闭"):M==="lock"?(k="lock",P=bs(E,H)):M==="media_player"?(k="tv",P=N?"播放中":"待机"):M==="vacuum"?(k="vacuum",P=E==="docked"?"充电座待命":E==="cleaning"?"正在清扫":E==="paused"?"清扫已暂停":E):M==="binary_sensor"||M==="sensor"?(k="sensor",H?P="传感器离线":S.includes("men_chuang")||G.includes("门窗")||(u==null?void 0:u.device_class)==="door"?P=E==="on"||E==="open"?"门窗 · 已打开":"门窗 · 已闭合":S.includes("ren_ti")||G.includes("人体")||(u==null?void 0:u.device_class)==="occupancy"||(u==null?void 0:u.device_class)==="motion"?P=E==="on"||E==="detected"?"感知 · 有人":"感知 · 无人":P=N?"已触发 · 活跃":"正常 · 待命"):(k="plug",P=N?"已开启":"已关闭");p.push({id:S,entityId:S,room:F,name:G,type:k,on:N,bri:ie,ct:et,dimmable:tt,supportsCt:it,temp:st,mode:nt,pos:rt,sub:P,fav:k!=="sensor"&&E!=="unknown",offline:H,receipt:null})}let x=Array.isArray(i)?[]:o;Array.isArray(i)&&i.length>0&&(x=i.slice(0,6).map(u=>{const S=String((u==null?void 0:u.id)??""),M=String((u==null?void 0:u.title)||(u==null?void 0:u.name)||`场景 ${S}`).trim(),F=String((u==null?void 0:u.room)||"").trim(),E=String((u==null?void 0:u.description)||(F?`${F} · 系统场景`:"SmartAgent 场景")).replace(/^系统固定灯光场景：/,"").replace(/。由 SmartAgent.*$/,""),H=M.includes("全关")||M.includes("关灯");return{id:`gw_scene_${S}`,name:M,desc:E,room:"all",hold:H,gatewaySceneId:S}}));let w=null;const A=((R=s==null?void 0:s.ai)==null?void 0:R.data)||(s==null?void 0:s.ai);if(A&&typeof A=="object"){const u=String(A.lastAction||"").trim(),S=Array.isArray(A.actionHistory)&&A.actionHistory.length>0?String(A.actionHistory[0]||"").trim():"",M=u||S;M&&(w=`最近动作：${M}（来自网关实时状态）`)}const T=xs(n,a);return{rooms:c.length>0?c:[],devs:Array.isArray(e)?p:r,scenes:x,feedTxt:w,questions:T}}class _s{constructor(){this.timer=null,this.visHandler=null}start(e){this.stop();let i=0,s=0;const n=o=>{this.timer!==null&&clearTimeout(this.timer),e.isActive()&&(this.timer=setTimeout(()=>{r()},o))},r=async()=>{if(this.timer=null,!e.isActive()||typeof document<"u"&&document.visibilityState==="hidden")return;i++;let o=2e3;try{const l=`${e.getGatewayBase().trim()}/api/v1/device/pair/start`;e.onStatus(`探测中 #${i}...`);const c=await fetch(l,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({device_name:"Web 中控屏",device_type:"web_control_screen"}),signal:AbortSignal.timeout(3e3)}),f=c.headers.get("content-type")||"";if(c.status===409){s=0,e.onStatus(`等待 SA 管理端开启配对窗口... (#${i})`),n(o);return}if(!c.ok||!f.includes("application/json"))throw new Error("gateway_probe_unavailable");const m=await c.json();s=0;const g=typeof(m==null?void 0:m.screen_token)=="string"&&m.screen_token.trim()?m.screen_token.trim():typeof(m==null?void 0:m.token)=="string"&&m.token.trim()?m.token.trim():"";if(g){e.onStatus("收到授权，正在连接..."),this.stop(),e.onAuthorized({...m,screen_token:g});return}e.onStatus(`等待极速配对... (#${i})`)}catch(a){s++,o=Math.min(15e3,2e3*Math.pow(2,Math.min(s-1,3))),console.warn(`[probe #${i}] 失败:`,a==null?void 0:a.message),e.onStatus(`等待网关配对服务... (#${i})`)}n(o)};typeof document<"u"&&(this.visHandler=()=>{document.visibilityState==="hidden"?this.timer!==null&&(clearTimeout(this.timer),this.timer=null):this.timer===null&&e.isActive()&&n(300)},document.addEventListener("visibilitychange",this.visHandler)),n(1500)}stop(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null),this.visHandler&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.visHandler),this.visHandler=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const ws={CHILD:2},$s=t=>(...e)=>({_$litDirective$:t,values:e});class ks{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,i,s){this._$Ct=e,this._$AM=i,this._$Ci=s}_$AS(e,i){return this.update(e,i)}update(e,i){return this.render(...i)}}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class We extends ks{constructor(e){if(super(e),this.it=$,e.type!==ws.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===$||e==null)return this._t=void 0,this.it=e;if(e===te)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const i=[e];return i.raw=i,this._t={_$litType$:this.constructor.resultType,strings:i,values:[]}}}We.directiveName="unsafeHTML",We.resultType=1;const D=$s(We);function Ye(t){return t==="sending"?h`<span class="badge sending"><i class="spin"></i>下发中</span>`:t==="ok"?h`<span class="badge ok">✓ 已确认</span>`:t==="unknown"?h`<span class="badge unknown">! 回执未知</span>`:$}function Jt(t,e,i){if(!t.linked)return $;const s=t.playlists.find(o=>o.id===t.playlistId)||t.playlists[0],n=s.tracks[t.trackIdx%s.tracks.length]||s.tracks[0],r=Math.min(100,Math.round(t.pos/Math.max(1,t.dur)*100));return h`
    <div
      class="dock ${t.playing?"playing":""}"
      id="dockBar"
      @click=${e}
    >
      <div class="cov" style="background:${s.color}">
        <span class="eq"><i></i><i></i><i></i></span>
      </div>
      <div class="meta">
        <div class="tt">${n.t}</div>
        <div class="ar">
          ${n.a} · 中控屏本机扬声器
          ${t.sleepMin?h` · 定时 ${t.sleepMin} 分钟后停`:$}
          ${t.ducked?h` · 语音压低音量中`:$}
        </div>
      </div>
      <div class="zones">
        ${Ye(t.receipt)}
        <span class="zchip">本机音量 ${t.masterVol}%</span>
      </div>
      <div class="ctrls" @click=${o=>o.stopPropagation()}>
        <button class="cbtn" data-mact="prev" title="上一首" @click=${o=>i("prev",o)}>
          ${D(C.prev)}
        </button>
        <button class="cbtn pri" data-mact="toggle" title="播放/暂停" @click=${o=>i("toggle",o)}>
          ${D(t.playing?C.pause:C.play)}
        </button>
        <button class="cbtn" data-mact="next" title="下一首" @click=${o=>i("next",o)}>
          ${D(C.next)}
        </button>
      </div>
      <div class="p" style="width:${r}%"></div>
    </div>
  `}function Ss(t,e){const i=t.playlists.find(a=>a.id===t.playlistId)||t.playlists[0],s=i.tracks[t.trackIdx%i.tracks.length]||i.tracks[0],n=Math.min(100,Math.round(t.pos/Math.max(1,t.dur)*100)),r=t.engineMode||"local_synth",o=t.haMediaEntities||[];return t.linked?h`
    <div class="rhead">
      <div class="meta">
        <h2>中控屏背景音乐</h2>
        <span class="pill ${t.playing?"occ":""}">
          ${t.playing?"● 本机播放中":"已暂停"}
        </span>
        <span class="pill">${i.name}</span>
      </div>
      <button class="chip-btn" id="bLinkToggle" @click=${e.onToggleLink}>
        停用中控屏播放器
      </button>
    </div>

    <div class="mpage">
      <div class="mcol">
        <div class="mnow ${t.playing?"playing":""}">
          <div class="mhero">
            <div class="mcover" style="background:${i.color}">
              <div class="tag">${i.tag}</div>
              <div class="big">${i.name.split("·")[0]}</div>
            </div>
            <div class="mmeta">
              <span class="src">
                <span class="eq"><i></i><i></i><i></i></span>${t.source}
              </span>
              <div class="tt">${s.t}</div>
              <div class="ar">${s.a}</div>
              <div class="sub">
                ${r==="local_synth"?`输出设备：中控屏本机扬声器（内置合成器 · 音量 ${t.masterVol}%）`:r==="ha_media"?`联动实体：${t.selectedHaMediaId||"等待发现 HA media_player.*"}`:`直连流地址：${t.streamUrl||"https://ice2.somafm.com/lush-128-mp3"}`}
              </div>
            </div>
          </div>

          <div class="seek">
            <div class="seek-bar" id="seek" @pointerdown=${e.onSeekPointerDown}>
              <div class="seek-fill" style="width:${n}%"></div>
            </div>
            <div class="seek-time">
              <span>${Ae(t.pos)}</span>
              <span>${Ae(t.dur)}</span>
            </div>
          </div>

          <div class="mctrl">
            <button
              class="mcbtn ${t.shuffle?"on":""}"
              data-mc="shuffle"
              title="随机播放"
              @click=${()=>e.onControl("shuffle")}
            >
              ${D(C.shuffle)}
            </button>
            <button class="mcbtn" data-mc="prev" title="上一首" @click=${()=>e.onControl("prev")}>
              ${D(C.prev)}
            </button>
            <button class="mcbtn play" data-mc="toggle" title="播放/暂停" @click=${()=>e.onControl("toggle")}>
              ${D(t.playing?C.pause:C.play)}
            </button>
            <button class="mcbtn" data-mc="next" title="下一首" @click=${()=>e.onControl("next")}>
              ${D(C.next)}
            </button>
            <button
              class="mcbtn ${t.sleepMin?"on":""}"
              data-mc="timer"
              title="定时停止"
              style="width:auto;padding:0 12px;font-size:12px;font-weight:600;gap:5px;display:inline-flex"
              @click=${()=>e.onControl("timer")}
            >
              ${D(C.timer)}<span>${t.sleepMin?`${t.sleepMin}m`:"定时"}</span>
            </button>
          </div>

          <div class="mvol">
            <div class="bar" id="mvol" @pointerdown=${e.onMasterVolPointerDown}>
              <div class="fill" style="width:${t.masterVol}%"></div>
              <div class="lbl">
                <span>🔊 中控屏本机扬声器音量（左右拖动调节硬件音量）</span>
                <span id="mvolLbl">${t.masterVol}%</span>
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text2)">
            <span>
              ${t.receipt==="sending"?"正在同步中控屏播放器…":t.receipt==="ok"?"✓ 中控屏播放器状态已确认":"背景音乐仅代表当前中控屏本机音乐"}
            </span>
            ${Ye(t.receipt)}
          </div>
        </div>

        <div>
          <div class="sec-t">
            <span>中控屏氛围歌单</span>
            <span>点选立即在本机播放</span>
          </div>
          <div class="pl-grid">
            ${t.playlists.map(a=>h`
                <button
                  class="plc ${a.id===t.playlistId?"on":""}"
                  data-pl="${a.id}"
                  @click=${()=>e.onSelectPlaylist(a.id)}
                >
                  <div class="sw" style="background:${a.color}">♪</div>
                  <div style="min-width:0">
                    <div class="nm">${a.name}</div>
                    <div class="ds">${a.desc}</div>
                  </div>
                </button>
              `)}
          </div>
        </div>
      </div>

      <div class="mcol">
        <div class="mzones">
          <div class="sec-t" style="margin:0 0 2px">
            <span>自研直连音乐引擎（无如影云中转 · 100% 自有界面）</span>
            <span>支持小智语音点歌</span>
          </div>

          <!-- 模式 1：直连在线曲库搜索 + 小智语音点歌（无中转） -->
          <div
            class="zrow ${t.playlistId==="online_search"?"on":""}"
            style="display:flex;flex-direction:column;gap:8px"
          >
            <div class="ztop">
              <div>
                <div class="nm">1. 直连在线曲库搜索 + 小智语音点歌（无中转）</div>
                <div class="st">${t.searchStatus||"输入歌手/歌名或对小智说「帮我播放周杰伦的晴天」即可直连播放"}</div>
              </div>
              <span class="pill ${t.playlistId==="online_search"?"occ":""}">
                ${t.searching?"搜索中…":t.playlistId==="online_search"?"在线播放中":"直连曲库"}
              </span>
            </div>
            <div style="display:flex;gap:8px;align-items:center">
              <input
                class="settings-input"
                style="flex:1;margin:0;height:36px;border-radius:10px;padding:0 12px;background:var(--surface2);border:1px solid var(--line);color:var(--text);font-size:12px"
                .value=${t.searchQuery??"周杰伦"}
                placeholder="输入歌手或歌名（如：周杰伦 晴天 / 陈奕迅 / 邓紫棋）"
                @input=${a=>{var l;return(l=e.onUpdateSearchQuery)==null?void 0:l.call(e,a.target.value)}}
                @keydown=${a=>{var l;a.key==="Enter"&&((l=e.onSearchOnlineMusic)==null||l.call(e,t.searchQuery||"周杰伦"))}}
              />
              <button
                class="chip-btn pri"
                style="height:36px;padding:0 14px;border-radius:10px;font-size:12px"
                @click=${()=>{var a;return(a=e.onSearchOnlineMusic)==null?void 0:a.call(e,t.searchQuery||"周杰伦")}}
              >
                🔍 立即搜索播放
              </button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${["周杰伦","陈奕迅","邓紫棋","林俊杰","王菲","久石让","古典钢琴","Lo-Fi Chill"].map(a=>h`
                  <button
                    class="chip-btn ${t.searchQuery===a&&t.playlistId==="online_search"?"pri":""}"
                    style="height:26px;padding:0 10px;font-size:11px;border-radius:8px"
                    @click=${()=>{var l;return(l=e.onSearchOnlineMusic)==null?void 0:l.call(e,a)}}
                  >
                    ${a}
                  </button>
                `)}
            </div>
          </div>

          <!-- 模式 2：本机内置合成器 -->
          <div
            class="zrow ${r==="local_synth"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=e.onSelectEngineMode)==null?void 0:a.call(e,"local_synth")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">2. 中控屏本机内置合成器（AudioTrack / WebAudio）</div>
                <div class="st">无需外部音箱或外网，直接通过中控屏本机喇叭实时播放环境爵士、原声、纯音乐与雨夜白噪音</div>
              </div>
              <span class="pill ${r==="local_synth"?"occ":""}">
                ${r==="local_synth"?"当前使用":"切换"}
              </span>
            </div>
          </div>

          <!-- 模式 3：Home Assistant 媒体播放器集成 -->
          <div
            class="zrow ${r==="ha_media"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=e.onSelectEngineMode)==null?void 0:a.call(e,"ha_media")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">3. Home Assistant 媒体播放器集成（Music Assistant / DLNA）</div>
                <div class="st">
                  ${o.length>0?`已发现 ${o.length} 个 HA 媒体播放器实体，直接通过网关下发 media_play / volume_set`:"自动发现网关 media_player.* 实体（可在 HA 接入 Music Assistant / Apple Music / 网易云 / MPD）"}
                </div>
              </div>
              <span class="pill ${r==="ha_media"?"occ":""}">
                ${r==="ha_media"?"已联动":"切换"}
              </span>
            </div>
            ${o.length>0?h`
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
                    ${o.map(a=>h`
                        <button
                          class="chip-btn ${t.selectedHaMediaId===a.id?"pri":""}"
                          style="height:28px;font-size:11px"
                          @click=${l=>{var c;l.stopPropagation(),(c=e.onSelectHaMedia)==null||c.call(e,a.id)}}
                        >
                          ${a.name} (${a.state})
                        </button>
                      `)}
                  </div>
                `:$}
          </div>

          <!-- 模式 4：开源音乐服务器 / 电台流直连 -->
          <div
            class="zrow ${r==="open_stream"&&t.playlistId!=="online_search"?"on":""}"
            style="cursor:pointer"
            @click=${()=>{var a;return(a=e.onSelectEngineMode)==null?void 0:a.call(e,"open_stream")}}
          >
            <div class="ztop">
              <div>
                <div class="nm">4. 开源音乐服务器 / 电台流直连（Navidrome / Icecast / MPD）</div>
                <div class="st">支持 HTTP/HTTPS 音频流（MP3 / AAC / OGG / FLAC）在中控屏本机直接解码播放</div>
              </div>
              <span class="pill ${r==="open_stream"?"occ":""}">
                ${r==="open_stream"?"直连中":"切换"}
              </span>
            </div>
          </div>

          <div class="sec-t" style="margin:6px 0 2px">
            <span>当前歌单曲目（点击直接切歌）</span>
            <span>${i.tracks.length} 首</span>
          </div>
          ${i.tracks.map((a,l)=>h`
              <div
                class="zrow ${l===t.trackIdx%i.tracks.length?"on":""}"
                style="padding:10px 12px;cursor:pointer"
                @click=${()=>{var c;return(c=e.onSelectTrackIdx)==null?void 0:c.call(e,l)}}
              >
                <div class="ztop">
                  <div>
                    <div class="nm">
                      ${l===t.trackIdx%i.tracks.length&&t.playing?"▶ ":`${l+1}. `}${a.t}
                    </div>
                    <div class="st">${a.a}</div>
                  </div>
                  <span style="font-size:11px;color:var(--text3)">${Ae(a.dur)}</span>
                </div>
              </div>
            `)}

          <div style="font-size:11px;color:var(--text3);line-height:1.5;margin-top:4px">
            说明：背景音乐属于中控屏本机功能；唤醒“小智”语音交互时本机音量会自动压低（Audio Ducking），对话结束后自动恢复。
          </div>
        </div>
      </div>
    </div>
  `:h`
      <div class="rhead">
        <div class="meta">
          <h2>中控屏背景音乐</h2>
          <span class="pill">已停用播放器</span>
        </div>
        <button class="chip-btn pri" id="bLinkToggle" @click=${e.onToggleLink}>
          启用中控屏播放器
        </button>
      </div>
      <div
        style="flex:1;border-radius:24px;background:var(--surface);border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center;"
      >
        <div style="width:68px;height:68px;border-radius:22px;background:var(--surface2);display:grid;place-items:center;color:var(--text2)">
          ${D(C.speaker)}
        </div>
        <div style="font-size:20px;font-weight:700">中控屏背景音乐已停用</div>
        <div style="font-size:13px;color:var(--text2);max-width:440px;line-height:1.6">
          背景音乐仅代表当前中控屏本机扬声器或绑定的 Home Assistant 媒体播放器，不按每个房间伪造独立音箱。点击右上角即可重新启用。
        </div>
      </div>
    `}function Ms(t,e,i,s){const n=!!t;if(!t)return h`<div class="sheet-mask" id="sheetMask"><div class="sheet" id="sheet"></div></div>`;const r=e.find(l=>l.id===t.room),o=t.receipt==="unknown"?h`<span>⚠️ 没收到设备回执，不会自动重发</span><button class="chip-btn pri" id="bRetry" @click=${s.onRetryRead}>重新读取状态</button>`:t.receipt==="sending"?h`<span>正在下发，等待设备回读…</span><span class="badge sending"><i class="spin"></i>下发中</span>`:h`<span>设备已回读，状态一致</span><span style="color:var(--ok)">● 在线</span>`;let a=h``;if(t.type==="light")if(!t.dimmable)a=h`
        <div
          style="padding:26px 20px;border-radius:18px;background:var(--surface2);border:1px solid var(--line);text-align:center"
        >
          <div
            style="width:74px;height:74px;border-radius:22px;background:${t.on?"rgba(255,181,71,.2)":"var(--surface)"};color:${t.on?"var(--amber)":"var(--text2)"};display:grid;place-items:center;margin:0 auto 12px"
          >
            ${D(C.bulb)}
          </div>
          <div style="font-size:21px;font-weight:700">${t.on?"灯具已开启":"灯具已关闭"}</div>
          <div style="font-size:12px;color:var(--text2);margin-top:6px">
            开关型照明回路（不支持调光与色温调节）· 点击直接切换开关状态
          </div>
        </div>
        <div class="seg" style="grid-template-columns:1fr 1fr;margin-top:8px">
          <button class="${t.on?"":"on"}" @click=${()=>s.onLightPower(!1)}>关灯</button>
          <button class="${t.on?"on":""}" @click=${()=>s.onLightPower(!0)}>开灯</button>
        </div>
      `;else{const l=[{k:2700,n:"暖烛光",c:"#FFB46B"},{k:3500,n:"暖白",c:"#FFD9A8"},{k:4500,n:"自然光",c:"#FFF3DF"},{k:5700,n:"日光",c:"#E6F0FF"}];a=h`
        <div class="vslider-wrap">
          <div class="vslider" id="vBri" @pointerdown=${s.onLightBriPointerDown}>
            <div class="vfill" id="vFill" style="height:${t.on?t.bri??70:0}%"></div>
            <div class="vlbl">
              <span id="vPct">${t.on?`${t.bri??70}%`:"已关"}</span>
              <span style="font-size:13px">上下拖动调光</span>
            </div>
          </div>
        </div>
        ${t.supportsCt!==!1?h`
              <div class="sec-t"><span>色温</span><span>${t.ct??4e3}K</span></div>
              <div class="ct-row">
                ${l.map(c=>h`
                    <button
                      class="ct ${t.ct===c.k?"sel":""}"
                      data-ct="${c.k}"
                      style="background:${c.c}"
                      @click=${()=>s.onLightCt(c.k)}
                    >
                      <span>${c.n}</span><span>${c.k}K</span>
                    </button>
                  `)}
              </div>
            `:$}
        <div class="seg" style="grid-template-columns:1fr 1fr;margin-top:8px">
          <button class="${t.on?"":"on"}" @click=${()=>s.onLightPower(!1)}>关灯</button>
          <button class="${t.on?"on":""}" @click=${()=>s.onLightPower(!0)}>开灯</button>
        </div>
      `}else if(t.type==="sensor")a=h`
      <div
        style="padding:26px 20px;border-radius:18px;background:var(--surface2);border:1px solid var(--line);text-align:center"
      >
        <div
          style="width:74px;height:74px;border-radius:22px;background:${t.on?"rgba(76,215,176,.16)":"var(--surface)"};color:${t.on?"var(--ok)":"var(--text2)"};display:grid;place-items:center;margin:0 auto 12px"
        >
          ${D(C.sensor)}
        </div>
        <div style="font-size:20px;font-weight:700">${ve(t)}</div>
        <div style="font-size:12px;color:var(--text2);margin-top:6px">
          传感器仅用于环境感知与状态回传，不支持下发开关控制指令
        </div>
      </div>
    `;else if(t.type==="ac"){const l=["制冷","制热","除湿","睡眠"],c=t.temp??25,g=565*(1-(c-16)/14*.75);a=h`
      <div class="dial">
        <svg viewBox="0 0 220 220">
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="rgba(255,255,255,.08)"
            stroke-width="14"
            stroke-dasharray="424 565"
            stroke-dashoffset="-70"
            stroke-linecap="round"
            transform="rotate(135 110 110)"
          />
          <circle
            cx="110"
            cy="110"
            r="90"
            fill="none"
            stroke="#38D5F5"
            stroke-width="14"
            stroke-dasharray="424 565"
            stroke-dashoffset="${g}"
            stroke-linecap="round"
            transform="rotate(135 110 110)"
          />
        </svg>
        <div>
          <div class="temp" id="acT">${c}°</div>
          <div class="sub">${t.on?`${t.mode??"制冷"} · 室内 ${(r==null?void 0:r.temp)!=null?`${r.temp}°`:"--"}`:"已关机"}</div>
        </div>
      </div>
      <div class="step-row">
        <button class="rbtn" id="acMinus" @click=${()=>s.onAcStep(-1)}>−</button>
        <button
          class="rbtn"
          id="acPow"
          style="width:110px;font-size:15px;background:${t.on?"var(--primary)":"var(--surface)"};color:${t.on?"#fff":"var(--text)"}"
          @click=${s.onAcPower}
        >
          ${t.on?"关机":"开机"}
        </button>
        <button class="rbtn" id="acPlus" @click=${()=>s.onAcStep(1)}>+</button>
      </div>
      <div class="sec-t"><span>模式</span></div>
      <div class="seg">
        ${l.map(v=>h`
            <button class="${t.mode===v&&t.on?"on":""}" data-md="${v}" @click=${()=>s.onAcMode(v)}>
              ${v}
            </button>
          `)}
      </div>
    `}else if(t.type==="curtain"){const l=t.pos??(t.on?100:0),c=(100-l)/2;a=h`
      <div class="curtain-vis">
        <div class="pane l" id="cPaneL" style="width:${c}%"></div>
        <div class="pane r" id="cPaneR" style="width:${c}%"></div>
      </div>
      <div class="hslider" id="cSlider" @pointerdown=${s.onCurtainPosPointerDown}>
        <div class="hfill" id="cFill" style="width:${l}%"></div>
        <div class="hlbl">
          <span>拖动调节开合度</span>
          <span id="cPct">${l}%</span>
        </div>
      </div>
      <div class="seg" style="grid-template-columns:repeat(3,1fr)">
        <button class="${l===0?"on":""}" data-cpos="0" @click=${()=>s.onCurtainQuickPos(0)}>全关</button>
        <button class="${l===50?"on":""}" data-cpos="50" @click=${()=>s.onCurtainQuickPos(50)}>半开 50%</button>
        <button class="${l===100?"on":""}" data-cpos="100" @click=${()=>s.onCurtainQuickPos(100)}>全开</button>
      </div>
    `}else t.type==="lock"?a=h`
      <div style="text-align:center;padding:28px 0">
        <div
          style="width:96px;height:96px;border-radius:28px;background:rgba(76,215,176,.15);color:var(--ok);display:grid;place-items:center;margin:0 auto 14px"
        >
          ${D(C.lock)}
        </div>
        <div style="font-size:22px;font-weight:700">${t.on?"门锁已上锁":"门锁已解锁"}</div>
        <div style="font-size:13px;color:var(--text2);margin-top:6px">
          ${t.sub||"高安全设备 · 操作需长按确认并记录日志"}
        </div>
      </div>
      <button
        class="scene hold"
        id="holdLock"
        style="width:100%;height:68px;align-items:center;justify-content:center"
        @pointerdown=${s.onLockHoldPointerDown}
      >
        <div class="bar" id="lockBar" style="width:${i}%"></div>
        <div class="nm">${t.on?"按住 1 秒解锁入户门":"按住 1 秒立即上锁"}</div>
        <div class="ds">松手即取消 · 防止误触</div>
      </button>
    `:a=h`
      <div style="padding:28px 0;text-align:center">
        <div style="font-size:22px;font-weight:700">${t.on?"运行中":"已关闭"}</div>
        <div style="font-size:13px;color:var(--text2);margin-top:6px">${ve(t)}</div>
      </div>
      <button
        class="chip-btn pri"
        style="height:54px;font-size:15px"
        ?disabled=${t.offline}
        @click=${s.onGenericToggle}
      >
        ${t.on?"关闭设备":"开启设备"}
      </button>
    `;return h`
    <div
      class="sheet-mask ${n?"open":""}"
      id="sheetMask"
      @click=${l=>{var c;((c=l.target)==null?void 0:c.id)==="sheetMask"&&s.onClose()}}
    >
      <div class="sheet" id="sheet">
        <div class="sheet-hd">
          <div>
            <div class="tt">${t.name}</div>
            <div class="sub">${(r==null?void 0:r.name)??""} · ${ve(t)}</div>
          </div>
          <button class="ibtn" id="sClose" @click=${s.onClose}>✕</button>
        </div>
        ${a}
        <div class="sheet-foot">${o}</div>
      </div>
    </div>
  `}function he(t,e,i,s,n){const r=i.find(f=>f.id===t.room);if(t.type==="sensor")return h`
      <div
        class="tile ${t.offline?"offline":""}"
        data-dev="${t.id}"
        style="cursor:default;background:${t.on?"rgba(76,215,176,.08)":"var(--surface)"};border-color:${t.on?"rgba(76,215,176,.3)":"var(--line)"}"
      >
        <div class="th">
          <div class="ic" style="background:${t.on?"rgba(76,215,176,.18)":"var(--surface2)"};color:${t.on?"var(--ok)":"var(--text2)"}">
            ${D(C.sensor)}
          </div>
          <span
            style="font-size:10px;font-weight:600;padding:3px 8px;border-radius:999px;background:var(--surface2);color:var(--text3);border:1px solid var(--line)"
          >
            仅状态反馈
          </span>
        </div>
        <div>
          ${e?h`<div class="rm">${(r==null?void 0:r.name)??""}</div>`:$}
          <div class="nm">${t.name}</div>
          <div class="st" style="color:${t.on?"var(--ok)":"var(--text2)"}">${ve(t)}</div>
        </div>
      </div>
    `;const o=t.type==="light",l=o&&!!t.dimmable&&t.on?t.bri??70:0,c=t.type==="ac"&&t.on;return h`
    <div
      class="tile ${t.on?"on":""} ${c?"cool":""} ${t.offline?"offline":""}"
      data-dev="${t.id}"
      @pointerdown=${f=>s(t,f)}
    >
      <div class="fill" style="width:${l}%"></div>
      <div class="th">
        <div class="ic">${D(C[t.type]||C.bulb)}</div>
        <div style="display:flex;align-items:center;gap:4px">
          ${Ye(t.receipt??null)}
          ${o&&!t.dimmable&&!t.receipt?h`<span
                style="font-size:10px;font-weight:700;padding:3px 8px;border-radius:999px;background:${t.on?"rgba(255,181,71,.2)":"var(--surface2)"};color:${t.on?"var(--amber)":"var(--text3)"}"
              >
                开关 · ${t.on?"开":"关"}
              </span>`:$}
          <button
            class="more"
            data-more="${t.id}"
            title="更多调节"
            @pointerdown=${f=>f.stopPropagation()}
            @click=${f=>{f.stopPropagation(),n(t.id,f)}}
          >
            ›
          </button>
        </div>
      </div>
      <div>
        ${e?h`<div class="rm">${(r==null?void 0:r.name)??""}</div>`:$}
        <div class="nm">${t.name}</div>
        <div class="st">${ve(t)}</div>
      </div>
    </div>
  `}function As(t,e,i,s,n,r){const o=e.filter(l=>l.type==="light"&&l.on).length,a=e.filter(l=>l.fav);return h`
    <div class="rhead">
      <div class="meta">
        <h2>全屋</h2>
        <span class="pill occ">● 2 人在家</span>
        <span class="pill">${o} 盏灯亮着</span>
      </div>
      <div class="meta">
        <span class="pill">轻点开关 · 左右拖动调亮度 · 点 › 打开细调</span>
      </div>
    </div>

    <div class="scenes">
      ${i.map(l=>h`
          <button
            class="scene ${l.hold?"hold":""}"
            data-scene="${l.id}"
            @click=${()=>{l.hold||r.onSceneClick(l)}}
            @pointerdown=${c=>{l.hold&&r.onSceneHoldPointerDown(l,c)}}
          >
            <div class="bar" style="width:${n[l.id]||0}%"></div>
            <div class="row">
              <span class="nm">${l.name}</span>
              <span style="color:var(--primary)">${D(C.spark)}</span>
            </div>
            <div class="ds">${l.desc}</div>
          </button>
        `)}
    </div>

    <div class="scroll">
      <div class="alert">
        <span><b>提醒</b> · 阳台窗户还开着，室外湿度偏高，建议关闭后再开除湿</span>
        <button class="chip-btn" id="jumpBalcony" @click=${()=>r.onJumpRoom("balcony")}>
          去阳台看看
        </button>
      </div>

      <div>
        <div class="sec-t">
          <span>房间（点卡片进入房间，点右下胶囊一键开关本房间灯）</span>
          <span>${t.length} 个空间</span>
        </div>
        <div class="rooms">
          ${t.map(l=>{const c=e.filter(g=>g.room===l.id&&g.type==="light"),f=c.filter(g=>g.on).length,m=e.find(g=>g.room===l.id&&g.type==="ac");return h`
              <div
                class="rcard ${f>0?"has-on":""}"
                data-go="${l.id}"
                @click=${()=>r.onJumpRoom(l.id)}
              >
                <div class="top-r">
                  <div>
                    <div class="rn">${l.name}</div>
                    <div class="occ ${l.occ?"on":""}">${l.occ?"● 有人":"无人"}</div>
                  </div>
                  <div class="env-mini">${l.temp!=null?`${l.temp}°`:"--"} · ${l.hum!=null?`${l.hum}%`:"--"}</div>
                </div>
                <div class="quick">
                  <button
                    class="qpill ${f>0?"on":""}"
                    data-roomlights="${l.id}"
                    @click=${g=>{g.stopPropagation(),r.onToggleRoomLights(l.id,g)}}
                  >
                    ${D(C.bulb)}<span>${f>0?`${f}/${c.length} 亮`:"灯已关"}</span>
                  </button>
                  <div style="display:flex;gap:6px;align-items:center">
                    ${m?h`<span class="qpill">${m.on?`空调 ${m.temp!=null?`${m.temp}°`:"运行中"}`:"空调关"}</span>`:h`<span></span>`}
                  </div>
                </div>
              </div>
            `})}
        </div>
      </div>

      <div>
        <div class="sec-t">
          <span>常用设备</span>
          <span>在全屋直接控制</span>
        </div>
        <div class="grid">
          ${a.map(l=>he(l,!0,t,r.onTilePointerDown,r.onOpenSheet))}
        </div>
      </div>
    </div>

    ${Jt(s,r.onOpenMusic,r.onMusicAction)}
  `}function Cs(t,e,i,s,n,r){const o=i.filter(v=>v.room===t.id),a=o.filter(v=>v.type==="light"),l=o.filter(v=>v.type==="ac"||v.type==="curtain"||v.type==="fan"),c=o.filter(v=>["tv","plug","lock","vacuum"].includes(v.type)),f=o.filter(v=>v.type==="sensor"),m=a.some(v=>!!v.dimmable),g=[{id:"r_bright",name:`${t.name}明亮`,desc:"本房间灯光 85%",room:t.id},{id:"r_cozy",name:`${t.name}柔和`,desc:"暖光 35% · 适合放松",room:t.id},{id:"r_off",name:"本房间全关",desc:"按住 1 秒关闭本房间设备",room:t.id,hold:!0}];return h`
    <div class="rhead">
      <div class="meta">
        <h2>${t.name}</h2>
        <span class="pill ${t.occ?"occ":""}">${t.occ?"● 有人":"无人"}</span>
        <span class="pill">🌡 ${t.temp!=null?`${t.temp}°C`:"--"}</span>
        <span class="pill">💧 ${t.hum!=null?`${t.hum}%`:"--"}</span>
      </div>
      <div class="meta">
        <button class="chip-btn" id="backAll" @click=${()=>r.onJumpRoom("all")}>
          ← 返回全屋
        </button>
      </div>
    </div>

    <div class="scenes">
      ${g.map(v=>h`
          <button
            class="scene ${v.hold?"hold":""}"
            data-rscene="${v.id}"
            @click=${()=>{v.hold||r.onSceneClick(v)}}
            @pointerdown=${d=>{v.hold&&r.onSceneHoldPointerDown(v,d)}}
          >
            <div class="bar" style="width:${n[v.id]||0}%"></div>
            <div class="row">
              <span class="nm">${v.name}</span>
              <span style="color:var(--primary)">${D(C.spark)}</span>
            </div>
            <div class="ds">${v.desc}</div>
          </button>
        `)}
    </div>

    <div class="scroll">
      ${a.length?h`
            <div>
              <div class="sec-t">
                <span>${m?"灯光（可调光卡片左右拖动调亮度 · 开关灯轻点切换）":"照明开关（轻点卡片直接开关灯具）"}</span>
                <span>${a.filter(v=>v.on).length}/${a.length} 开启</span>
              </div>
              <div class="grid">
                ${a.map(v=>he(v,!1,e,r.onTilePointerDown,r.onOpenSheet))}
              </div>
            </div>
          `:$}

      ${l.length?h`
            <div>
              <div class="sec-t"><span>温度 · 窗帘 · 空气</span></div>
              <div class="grid">
                ${l.map(v=>he(v,!1,e,r.onTilePointerDown,r.onOpenSheet))}
              </div>
            </div>
          `:$}

      ${c.length?h`
            <div>
              <div class="sec-t"><span>影音 · 插座与安防</span></div>
              <div class="grid">
                ${c.map(v=>he(v,!1,e,r.onTilePointerDown,r.onOpenSheet))}
              </div>
            </div>
          `:$}

      ${f.length?h`
            <div>
              <div class="sec-t">
                <span>环境与状态传感器（仅实时状态反馈 · 不可操作）</span>
                <span>${f.length} 个探头</span>
              </div>
              <div class="grid">
                ${f.map(v=>he(v,!1,e,r.onTilePointerDown,r.onOpenSheet))}
              </div>
            </div>
          `:$}
    </div>

    ${Jt(s,r.onOpenMusic,r.onMusicAction)}
  `}function Es(t,e,i,s,n,r,o,a,l,c,f,m,g,v,d,p,x,w){return h`
    <aside class="side">
      <div class="clock-card">
        <div class="time-row">
          <div class="time" id="clk">${t}</div>
        </div>
        <div class="date" id="dt">${e}</div>
        <div class="wx">
          <span><b>${i}</b>${""}</span>
          <span>实时环境</span>
        </div>
      </div>

      <div class="env">
        <div class="env-c"><div class="k">室内均温</div><div class="v">${n}</div></div>
        <div class="env-c"><div class="k">室内湿度</div><div class="v">${r}</div></div>
        <div class="env-c"><div class="k">空气质量</div><div class="v">${o}</div></div>
        <div class="env-c"><div class="k">在场状态</div><div class="v" id="eHome">${l>0?"有人":"无人"}</div></div>
        <div class="env-c"><div class="k">亮着的灯</div><div class="v" id="eLights">${a} 盏</div></div>
        <div class="env-c"><div class="k">有人房间</div><div class="v" id="eOcc">${l} 间</div></div>
      </div>

      <div class="feed" id="feedCard">
        <div class="tag">
          <span>✦ SmartAgent · 实时动态</span>
          <span style="color:var(--text2);font-weight:500">以网关回读为准</span>
        </div>
        <div class="msg" id="feedTxt">${c}</div>
        <div class="acts">
          ${f?$:h`<button class="chip-btn" id="bUndo" @click=${d}>撤销这次操作</button>`}
          ${m?$:h`<button class="chip-btn" id="bMuteRule" @click=${p}>以后别这样</button>`}
        </div>
      </div>

      ${g?h`
            <div class="q" id="qCard">
              <div class="hd">
                <span>💬 待我回答</span>
                <span id="qIdx">${v}</span>
              </div>
              <div class="qt" id="qTxt">${g.q}</div>
              <div class="acts">
                <button class="chip-btn pri" data-q="yes" @click=${()=>x("yes")}>同意</button>
                <button class="chip-btn" data-q="later" @click=${()=>x("later")}>暂时不要</button>
                <button class="chip-btn" data-q="never" @click=${()=>x("never")}>不用了</button>
              </div>
            </div>
          `:$}

      <button class="voice" id="bVoice" @click=${w}>
        <div class="orb"></div>
        <div>
          <div class="t1">说“小智”，或点我说话</div>
          <div class="t2">“把客厅灯调暗一点” · “我要睡觉了”</div>
        </div>
      </button>
    </aside>
  `}function Ts(t,e,i,s,n,r,o){const a=i.zones.filter(f=>f.joined&&f.online),l=i.linked&&i.playing&&a.length>0,c=i.linked?l?"音乐 · 播放中":"音乐":"音乐 · 未接入";return h`
    <header class="top">
      <div class="brand">
        <div class="logo">✦</div>
        <div>
          <div class="t1">我的家</div>
          <div class="t2" id="greet">${s}</div>
        </div>
      </div>

      <nav class="tabs" id="tabs" role="tablist" aria-label="房间切换">
        <button
          class="tab ${t==="all"?"active":""}"
          data-room="all"
          role="tab"
          aria-selected="${t==="all"?"true":"false"}"
          @click=${()=>o.onSelectRoom("all")}
        >
          全屋
        </button>
        ${e.map(f=>h`
            <button
              class="tab ${t===f.id?"active":""}"
              data-room="${f.id}"
              role="tab"
              aria-selected="${t===f.id?"true":"false"}"
              @click=${()=>o.onSelectRoom(f.id)}
            >
              ${f.occ?h`<span class="dot"></span>`:$}${f.name}
            </button>
          `)}
      </nav>

      <div class="top-right">
        <button
          class="mus-pill ${l?"on playing":""} ${t==="music"?"active":""}"
          id="bMusic"
          title="背景音乐"
          @click=${o.onToggleMusicView}
        >
          <span class="eq"><i></i><i></i><i></i></span>
          <span id="musPillTxt">${c}</span>
        </button>
        <div
          class="net ${r==="warn"?"warn":r==="bad"?"bad":""}"
          id="netBadge"
          title="网络与网关设置"
          @click=${o.onOpenSettings}
        >
          <i></i><span id="netTxt">${n}</span>
        </div>
        <button class="ibtn" id="bTheme" title="切换日/夜外观" @click=${o.onToggleTheme}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </button>
        <button class="ibtn" id="bSaver" title="进入息屏时钟" @click=${o.onOpenSaver}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        </button>
        ${o.onSwitchToMobile?h`
              <button
                class="ibtn"
                id="bMobileView"
                title="切换至手机端 V5 竖屏布局"
                @click=${o.onSwitchToMobile}
              >
                📱
              </button>
            `:$}
        <button class="ibtn" id="bSettings" title="极简设置/诊断" @click=${o.onOpenSettings}>
          ${D(C.settings)}
        </button>
      </div>
    </header>
  `}function Rs(t,e,i,s,n,r){return h`
    <div class="vo ${t?"open":""}" id="vo">
      ${e?h`<div
            id="vDuckHint"
            style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:999px;background:rgba(56,213,245,.15);border:1px solid rgba(56,213,245,.35);font-size:12px;color:var(--cyan)"
          >
            🔉 已自动把背景音乐调低，说完恢复
          </div>`:$}
      <div class="vorb"></div>
      <div class="vtranscript" id="vSaid">${i}</div>
      <div class="vsteps" id="vSteps">
        <span class="vstep ${s===0?"on":""}">1 听见</span>
        <span class="vstep ${s===1?"on":""}">2 理解</span>
        <span class="vstep ${s===2?"on":""}">3 执行</span>
        <span class="vstep ${s===3?"on":""}">4 设备已回读</span>
      </div>
      <div class="vreply" id="vAns">${n}</div>
      <button class="chip-btn" id="vClose" style="height:40px;padding:0 20px" @click=${r}>
        关闭 (Esc)
      </button>
    </div>
  `}function Ds(t,e,i,s,n,r,o,a="--",l=0,c="以传感器回读为准"){const f=s.zones.filter(d=>d.joined&&d.online),m=s.linked&&s.playing&&f.length>0,g=s.playlists.find(d=>d.id===s.playlistId)||s.playlists[0],v=g.tracks[s.trackIdx%g.tracks.length]||g.tracks[0];return h`
    <div class="saver ${t?"open":""}" id="saver" @click=${o}>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:16px;color:#6c7893">我的家 · 轻触屏幕任意位置唤醒</span>
        ${m?h`<span id="sMus" style="display:inline-flex;align-items:center;gap:8px;font-size:15px;color:#8fa0c2">
              ♪ 正在播放 · <b id="sMusTrack" style="color:#dde3f0">${v.t} · ${v.a}</b>
            </span>`:$}
      </div>
      <div>
        <div class="big-t" id="sClk">${e}</div>
        <div class="big-d" id="sDt">${i}</div>
      </div>
      <div class="bot">
        <span>室内 <b>${n}</b> · 湿度 <b>${a}</b></span>
        <span>有人房间 <b id="sHome">${l} 间</b></span>
        <span>开启的灯 <b id="sLights">${r} 盏</b></span>
        <span>全屋安防 <b>${c}</b></span>
      </div>
    </div>
  `}function Is(t,e,i){if(!t)return $;const s=t.body&&t.body!==t.title?t.body:"";return h`
    <div
      class="sheet-mask open"
      id="dueReminderMask"
      role="alertdialog"
      aria-modal="true"
      style="z-index:9999;display:grid;place-items:center;background:rgba(5,9,18,.78);backdrop-filter:blur(10px)"
    >
      <div
        class="sheet"
        style="width:460px;max-width:90vw;border-radius:22px;background:var(--bg2);border:1px solid rgba(251,191,36,.45);padding:26px 28px;gap:16px;box-shadow:0 24px 64px rgba(0,0,0,.55)"
      >
        <div style="display:flex;align-items:center;gap:12px">
          <div
            style="width:44px;height:44px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#fbbf24);display:grid;place-items:center;color:#08101d;font-size:20px;font-weight:900"
          >
            ⏰
          </div>
          <div>
            <div class="tt" style="font-size:18px;font-weight:800">AI 管家到点提醒</div>
            <div class="sub" style="margin-top:2px">${t.remindAt||"刚刚到点"}</div>
          </div>
        </div>
        <div style="padding:14px 16px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid var(--line)">
          <div style="font-size:17px;font-weight:700;color:var(--ink1)">${t.title}</div>
          ${s?h`<div style="margin-top:6px;font-size:14px;color:var(--ink2);line-height:1.5">${s}</div>`:$}
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:4px">
          <button
            class="chip-btn"
            style="height:40px;padding:0 16px;border-radius:12px;font-weight:600"
            @click=${i}
          >
            5 分钟后再提醒
          </button>
          <button
            class="chip-btn"
            style="height:40px;padding:0 20px;border-radius:12px;font-weight:800;background:#fbbf24;color:#08101d;border-color:#fbbf24"
            @click=${e}
          >
            知道了
          </button>
        </div>
      </div>
    </div>
  `}function zs(t,e,i,s){return t?h`
    <div
      class="sheet-mask open"
      id="settingsMask"
      @click=${n=>{var r;((r=n.target)==null?void 0:r.id)==="settingsMask"&&s()}}
    >
      <div
        class="sheet"
        style="width:760px;max-width:92vw;background:var(--bg2);border-left:1px solid var(--line2);padding:24px 26px;gap:16px"
      >
        <div
          class="sheet-hd"
          style="padding-bottom:14px;border-bottom:1px solid var(--line)"
        >
          <div style="display:flex;align-items:center;gap:12px">
            <div
              style="width:42px;height:42px;border-radius:14px;background:linear-gradient(135deg,var(--primary),var(--cyan));display:grid;place-items:center;color:#08101d;font-weight:900;box-shadow:0 8px 20px rgba(91,108,240,.35)"
            >
              ${D(C.settings)}
            </div>
            <div>
              <div class="tt" style="font-size:19px;font-weight:800">系统设置与中枢诊断 · 极简设置/诊断</div>
              <div class="sub" style="margin-top:2px">显示与息屏 · 语音免唤醒 · 网关受限配对 · 能耗与视觉感知</div>
            </div>
          </div>
          <button
            class="chip-btn"
            style="height:38px;padding:0 16px;border-radius:12px;font-weight:700"
            @click=${s}
          >
            ✕ 完成并返回
          </button>
        </div>
        <div class="scroll" style="gap:14px;padding-right:4px">
          ${e}
          ${i}
        </div>
      </div>
    </div>
  `:$}function St(){const t=typeof localStorage<"u"?(localStorage.getItem("screen_token")||"").trim():"",e={Accept:"application/json"};return t&&(e.Authorization=`Bearer ${t}`),{token:t,headers:e}}function Ps(t){if(t)return t.replace(/^http/i,"ws");const e=window.location;return`${e.protocol==="https:"?"wss:":"ws:"}//${e.host}`}function Mt(t,e){if(!(typeof window>"u"))try{const i=window.speechSynthesis;if(i&&typeof SpeechSynthesisUtterance=="function"){i.cancel();const s=new SpeechSynthesisUtterance(t);s.lang="zh-CN",s.volume=Math.max(.2,Math.min(1,e)),i.speak(s)}}catch(i){console.warn("[DueReminderPush] speech synthesis unavailable",i)}}function At(){var t;if(!(typeof window>"u"))try{(t=window.speechSynthesis)==null||t.cancel()}catch(e){console.warn("[DueReminderPush] speech synthesis cancel skipped",e)}}class Ls{constructor(e){this.callbacks=e,this.ws=null,this.reconnectTimer=null,this.snoozeTimer=null,this.disposed=!1,this.seenDeliveryIds=new Set,this.lastCatchupEpochMs=Date.now()-10*6e4}start(){this.disposed=!1,this.connect()}stop(){this.disposed=!0,this.reconnectTimer!==null&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.snoozeTimer!==null&&(clearTimeout(this.snoozeTimer),this.snoozeTimer=null),this.closeSocket()}acknowledgeSeen(e){if(At(),!e)return;const i=this.callbacks.getGatewayUrl(),{headers:s}=St();this.postJson(`${i}/api/v1/steward/reminder-deliveries/${encodeURIComponent(e)}/seen`,s)}snooze(e,i=5){At(),!(typeof window>"u")&&(this.snoozeTimer!==null&&clearTimeout(this.snoozeTimer),this.snoozeTimer=window.setTimeout(()=>{this.snoozeTimer=null,!this.disposed&&(this.callbacks.onAlertTriggered(e),Mt(e.speechText,this.callbacks.getTtsVolumeRatio()))},i*6e4))}closeSocket(){const e=this.ws;if(this.ws=null,!!e)try{e.onclose=null,e.close(1e3,"cleanup")}catch(i){console.warn("[DueReminderPush] socket close skipped",i)}}scheduleReconnect(e=8e3){this.disposed||typeof window>"u"||this.reconnectTimer!==null||(this.reconnectTimer=window.setTimeout(()=>{this.reconnectTimer=null,this.connect()},e))}async postJson(e,i,s){try{const n=s?{...i,"Content-Type":"application/json"}:i;await fetch(e,{method:"POST",headers:n,body:s?JSON.stringify(s):void 0})}catch(n){console.warn("[DueReminderPush] receipt post failed",n)}}async fetchCatchup(e,i){const s=`${e}/api/v1/steward/reminders/due-recent?limit=10&since_epoch_ms=${this.lastCatchupEpochMs}`,n=await fetch(s,{headers:i});if(!n.ok)return;const r=await n.json(),o=Array.isArray(r==null?void 0:r.items)?r.items:[];for(const a of o.slice().reverse())this.presentItem(a,i,e)}handleMessage(e,i,s){try{const n=JSON.parse(e);((n==null?void 0:n.event_type)||(n==null?void 0:n.type))==="steward.reminder.due"&&(n!=null&&n.data)&&this.presentItem(n.data,i,s)}catch(n){console.warn("[DueReminderPush] non-json ws frame ignored",n)}}async connect(){var n;if(this.disposed||typeof window>"u"||typeof WebSocket!="function")return;const{token:e,headers:i}=St();if(!e&&!this.callbacks.isCloudTunnelHost()){this.scheduleReconnect(1e4);return}const s=this.callbacks.getGatewayUrl();try{await this.fetchCatchup(s,i);const r=await fetch(`${s}/api/v1/events/ticket`,{method:"POST",headers:i});if(!r.ok){this.scheduleReconnect(12e3);return}const o=String(((n=await r.json())==null?void 0:n.ticket)||"").trim();if(!o||this.disposed)return;const a=new WebSocket(`${Ps(s)}/api/v1/events?ticket=${encodeURIComponent(o)}`);this.ws=a,a.onmessage=l=>this.handleMessage(String(l.data||""),i,s),a.onclose=()=>{this.ws===a&&(this.ws=null),this.scheduleReconnect(6e3)},a.onerror=()=>this.closeSocket()}catch(r){console.warn("[DueReminderPush] push channel reconnect scheduled",r),this.scheduleReconnect(1e4)}}presentItem(e,i,s){const n=String((e==null?void 0:e.delivery_id)||"").trim();if(n&&this.seenDeliveryIds.has(n))return;n&&this.seenDeliveryIds.add(n);const r=Number((e==null?void 0:e.pushed_at_epoch_ms)||0);r>this.lastCatchupEpochMs&&(this.lastCatchupEpochMs=r);const o=String((e==null?void 0:e.title)||(e==null?void 0:e.body)||"管家到点提醒").trim(),a=String((e==null?void 0:e.body)||o).trim(),l=String((e==null?void 0:e.speech_text)||`管家提醒：${o}`).trim(),c={deliveryId:n,scheduleId:String((e==null?void 0:e.schedule_id)||n),title:o,body:a,speechText:l,remindAt:String((e==null?void 0:e.remind_at)||"")};this.callbacks.onAlertTriggered(c),(e==null?void 0:e.speak)!==!1&&Mt(l,this.callbacks.getTtsVolumeRatio()),n&&this.postJson(`${s}/api/v1/steward/reminder-deliveries/${encodeURIComponent(n)}/displayed`,i,{contract_version:"steward.screen_display_ack.v1",display_id:`web_${n}`})}}function Fs(t){return D(C[t]||C.bulb)}function Zt(t){return D(t==="away"||t==="alloff"?C.power||C.spark:t==="movie"?C.tv:(t==="sleep"||t==="night")&&C.moon||C.spark)}function Xt(t){return t.hold?{tag:"长按 1s",color:"#FF7B7B"}:t.id==="sleep"||t.id==="night"?{tag:"睡眠安享",color:"#7C8CFF"}:t.id==="movie"?{tag:"影音联动",color:"#38D5F5"}:{tag:"一键执行",color:"#FFB547"}}function Ct(t){return Ae(t)}function Kt(t){return t.playlists.find(e=>e.id===t.playlistId)||t.playlists[0]}function Yt(t){const e=Kt(t);return e.tracks[t.trackIdx%e.tracks.length]||e.tracks[0]}function Et(){return{activityChains:[{id:"act-1",title:"客厅渐亮夜灯与柔光灯带",time:"21:18:04",room:"客厅",trigger:"人体存在传感器 binary_sensor.living_presence",condition:"室内照度 12lx < 40lx · 非休息模式",decision:"夜间柔和跟人亮灯策略（rule_night_soft_follow）",action:"light.turn_on(l_strip, brightness=35%, kelvin=2700)",receipt:"已回读确认 ✓ (38ms)",status:"ok",statusText:"已回读确认 ✓"},{id:"act-2",title:"书房台灯状态同步异常",time:"20:42:19",room:"书房",trigger:"用户手势点击 tile(s_desk)",condition:"Zigbee 路由节点响应超时",decision:"单次下发控制指令（遵守不自动重发契约）",action:"light.turn_on(s_desk)",receipt:"! 回执未知 · 未收到物理状态回流",status:"unknown",statusText:"未确认 · 不自动重发"},{id:"act-3",title:"主卧睡前温度微调",time:"20:15:00",room:"主卧",trigger:"AI 习惯引擎定时预热",condition:"主卧温度 26.1°C · 湿度 52%",decision:"睡前舒适温控策略",action:"climate.set_temperature(m_ac, 24°C, mode=sleep)",receipt:"已回读确认 ✓ (51ms)",status:"ok",statusText:"已回读确认 ✓"},{id:"act-4",title:"远程语音请求开启玄关门锁",time:"18:09:42",room:"玄关",trigger:"远场语音意图 lock.unlock(e_lock)",condition:"高风险设备 r3 安全防线触发",decision:"管家策略拦截：门锁严禁无授权远场自动解锁",action:"已拦截 · 未下发物理指令",receipt:"安全防线已保护 · 仅只读展示",status:"blocked",statusText:"安全拦截 · r3 只读"}],inboxItems:[{id:"inb-1",kind:"habit",tag:"AI 习惯候选 · 置信度 91%",time:"10 分钟前",title:"将「23:30 主卧自动切入休息模式」设为固定规则？",desc:"过去 7 天你有 6 天在 23:25–23:40 关闭主卧顶灯并保留床头 15% 微光。"},{id:"inb-2",kind:"warn",tag:"设备异常提醒 · Zigbee",time:"46 分钟前",title:"书房台灯 (s_desk) 信号弱或掉线",desc:"最近一次控制未收到物理回执，建议检查书房插座供电或网关信号。"}],sceneDrafts:[{id:"draft-read",name:"周末午后阅读",prompt:"周末下午把客厅纱帘关到 50%，打开沙发灯带 45% 暖光，播放轻音乐",actionsSummary:"客厅纱帘 50% · 沙发灯带 45% (3200K) · 背景音乐《午后原声》",approved:!1}],chatMessages:[{role:"ai",text:"晚上好！全屋目前有 4 盏灯亮起，客厅与主卧有人。你可以直接对我说「把客厅灯调暗一点」、「开启主卧休息模式」，或让我帮你生成新场景。",time:"21:15"}]}}function Os(t,e){if(t.offline)return"离线 · 请检查供电";if(t.receipt==="sending")return"指令已下发 · 待回读…";if(t.receipt==="unknown")return"! 回执未知 · 请核对";if(t.type==="light")return t.on?t.dimmable?`已开启 · ${t.bri??80}%`:"已开启":"已关闭";if(t.type==="ac")return t.on?`${t.mode||"制冷"} ${t.temp??25}°`:"已关闭";if(t.type==="curtain")return(t.pos??0)>5?`开启 ${t.pos}%`:"已关闭";if(t.type==="lock")return"已上锁 · 安全只读";if(t.type==="speaker"){const i=e.zones.find(s=>s.room===t.room);return!i||!i.online?"离线":e.linked&&e.playing&&i.joined?`播放中 · 音量 ${i.vol}%`:`待机 · 音量 ${i.vol}%`}return t.on?t.sub||"运行中":"已关闭"}function Tt(t,e,i,s){const n=t.type==="speaker"?e.zones.find(l=>l.room===t.room):null,r=t.type==="speaker"?!!(e.linked&&e.playing&&(n!=null&&n.joined)&&(n!=null&&n.online)):!!(t.on&&!t.offline),o=t.type==="light"&&t.dimmable&&t.on?t.bri||0:t.type==="speaker"&&r&&n?n.vol:0;let a=$;return t.offline?a=h`<span class="m-badge off">离线</span>`:t.receipt==="sending"?a=h`<span class="m-badge wait">下发中…</span>`:t.receipt==="unknown"?a=h`<span class="m-badge warn">! 未确认</span>`:t.receipt==="ok"?a=h`<span class="m-badge ok">✓ 已确认</span>`:t.type==="lock"&&(a=h`<span class="m-badge lock">安全只读</span>`),h`
    <div
      class="tile m-tile ${r?"on":""} ${t.offline?"off":""}"
      data-id="${t.id}"
      @pointerdown=${l=>s.onTilePointerDown(t,l)}
    >
      <div class="fill" style="width:${o}%"></div>
      <div class="top">
        <div class="ico">${Fs(t.type)}</div>
        <div style="display:flex;align-items:center;gap:4px">
          ${a}
          <button
            class="more"
            title="细腻调节"
            @pointerdown=${l=>l.stopPropagation()}
            @click=${l=>{l.stopPropagation(),s.onOpenSheet(t.id)}}
          >
            ›
          </button>
        </div>
      </div>
      <div>
        <div class="nm">${i?`${i} · ${t.name}`:t.name}</div>
        <div class="st">${Os(t,e)}</div>
      </div>
    </div>
  `}function Rt(t){const e=t.temp!=null?`${t.temp}°C`:"--",i=t.hum!=null?`${t.hum}%`:"--";return`${e} · ${i}`}function Bs(t){const e=t.map(s=>s.temp).filter(s=>typeof s=="number"&&Number.isFinite(s)),i=t.map(s=>s.hum).filter(s=>typeof s=="number"&&Number.isFinite(s));return{avgTemp:e.length>0?`${(e.reduce((s,n)=>s+n,0)/e.length).toFixed(1)}°`:"--",avgHum:i.length>0?`${Math.round(i.reduce((s,n)=>s+n,0)/i.length)}%`:"--"}}function Hs(t,e){const i=t.devs.filter(a=>a.type==="light"&&a.on&&!a.offline).length,s=t.rooms.filter(a=>a.occ).length,n=t.rooms.find(a=>a.id===t.activeRoomId)||null,{avgTemp:r,avgHum:o}=Bs(t.rooms);return h`
    <div class="m-tab-body">
      <!-- Room Pills Horizontal Bar -->
      <div class="m-room-pills" role="tablist" aria-label="房间切换">
        <button
          class="m-rpill ${t.activeRoomId==="all"?"active":""}"
          @click=${()=>e.onSelectRoom("all")}
        >
          全屋
        </button>
        ${t.rooms.map(a=>{const l=!!t.roomRestMap[a.id];return h`
            <button
              class="m-rpill ${t.activeRoomId===a.id?"active":""}"
              @click=${()=>e.onSelectRoom(a.id)}
            >
              ${a.occ?h`<span class="m-occ-dot"></span>`:$}
              <span>${a.name}</span>
              ${l?h`<span title="休息模式中">🌙</span>`:$}
            </button>
          `})}
      </div>

      <!-- 6-Cell Micro Environment Bar -->
      <div class="m-env-strip">
        <div class="m-env-cell">
          <span class="k">室外</span>
          <span class="v">--</span>
        </div>
        <div class="m-env-cell">
          <span class="k">室内均温</span>
          <span class="v">${r}</span>
        </div>
        <div class="m-env-cell">
          <span class="k">湿度</span>
          <span class="v">${o}</span>
        </div>
        <div class="m-env-cell">
          <span class="k">PM2.5</span>
          <span class="v">--</span>
        </div>
        <div class="m-env-cell">
          <span class="k">亮灯</span>
          <span class="v amber">${i} 盏</span>
        </div>
        <div class="m-env-cell">
          <span class="k">有人房间</span>
          <span class="v ok">${s} 间</span>
        </div>
      </div>

      <!-- AI Proactive Feed Card (Aligned with V5 Left Sidebar Feed) -->
      <div class="feed m-feed">
        <div class="tag">
          <span>✦ 小智管家 · 刚刚为你处理</span>
          <span>可随时撤销</span>
        </div>
        <div class="msg">${t.feedTxt}</div>
        <div class="acts">
          <button
            class="chip-btn"
            ?disabled=${t.feedUndone}
            style=${t.feedUndone?"opacity:0.5":""}
            @click=${e.onUndoFeed}
          >
            ${t.feedUndone?"✓ 已撤销":"撤销这次操作"}
          </button>
          <button
            class="chip-btn"
            ?disabled=${t.feedMuted}
            style=${t.feedMuted?"opacity:0.5":""}
            @click=${e.onMuteFeed}
          >
            ${t.feedMuted?"✓ 已记住偏好":"以后别这样"}
          </button>
        </div>
      </div>

      <!-- Owner Question Card (Aligned with V5 Owner Question) -->
      ${t.curQ?h`
            <div class="q m-q">
              <div class="hd">
                <span>💡 管家贴心询问</span>
                <span>${t.qCounter}</span>
              </div>
              <div class="qt">${t.curQ.q}</div>
              <div class="acts">
                <button class="chip-btn pri" @click=${()=>e.onAnswerQuestion("yes")}>同意</button>
                <button class="chip-btn" @click=${()=>e.onAnswerQuestion("later")}>暂时不要</button>
                <button class="chip-btn" @click=${()=>e.onAnswerQuestion("no")}>不用了</button>
              </div>
            </div>
          `:$}

      ${t.activeRoomId==="all"?h`
            <!-- Quick Scenes Horizontal Scroll -->
            <div class="m-sec-hd">
              <span>常用场景</span>
              <span class="sub">点按即执行 · 离家/全关需按住 1 秒防误触</span>
            </div>
            <div class="scenes m-scenes">
              ${t.scenes.map(a=>{const l=t.holdProgressMap[a.id]||0,c=Xt(a);return h`
                  <div
                    class="scene m-scene"
                    data-scene="${a.id}"
                    @pointerdown=${f=>{a.hold&&e.onSceneHoldPointerDown(a,f)}}
                    @click=${()=>{a.hold||e.onSceneClick(a)}}
                  >
                    <div class="bar" style="width:${l}%"></div>
                    <div class="s-top">
                      <div class="s-ico" style="color:${c.color}">${Zt(a.id)}</div>
                      <span class="s-tag">${c.tag}</span>
                    </div>
                    <div>
                      <div class="s-name">${a.name}</div>
                      <div class="s-desc">${a.desc}</div>
                    </div>
                  </div>
                `})}
            </div>

            <!-- 2-Column Room Overview Cards with 1-Tap Light & Rest Mode Toggles -->
            <div class="m-sec-hd">
              <span>房间速览与免打扰</span>
              <span class="sub">点按进入房间 · 可一键开关房间灯或切休息模式</span>
            </div>
            <div class="m-room-grid">
              ${t.rooms.map(a=>{const l=t.devs.filter(m=>m.room===a.id),c=l.filter(m=>m.type==="light"&&m.on&&!m.offline).length,f=!!t.roomRestMap[a.id];return h`
                  <div
                    class="m-rcard ${c>0?"lit":""} ${f?"rest":""}"
                    @click=${()=>e.onSelectRoom(a.id)}
                  >
                    <div class="m-rc-top">
                      <div>
                        <div class="m-rc-name">
                          <span>${a.name}</span>
                          ${a.occ?h`<span class="m-occ-dot" title="有人"></span>`:$}
                        </div>
                        <div class="m-rc-env">${Rt(a)}</div>
                      </div>
                      <span class="m-rc-cnt">${l.length} 设备</span>
                    </div>
                    <div class="m-rc-actions" @click=${m=>m.stopPropagation()}>
                      <button
                        class="m-mini-pill ${c>0?"lit":""}"
                        @click=${()=>e.onToggleRoomLights(a.id)}
                      >
                        💡 ${c>0?`${c} 盏亮`:"全关"}
                      </button>
                      <button
                        class="m-mini-pill ${f?"rest":""}"
                        title="切换本房休息免打扰模式"
                        @click=${()=>e.onToggleRoomRest(a.id)}
                      >
                        ${f?"🌙 休息中":"☀ 正常"}
                      </button>
                    </div>
                  </div>
                `})}
            </div>

            <!-- High-Frequency Devices 2-Column Grid -->
            <div class="m-sec-hd">
              <span>高频受控设备</span>
              <span class="sub">单击开关 · 左右滑调光 · 点 › 弹出细腻控制</span>
            </div>
            <div class="m-tile-grid">
              ${t.devs.filter(a=>a.fav).map(a=>{var c;const l=((c=t.rooms.find(f=>f.id===a.room))==null?void 0:c.name)||"";return Tt(a,t.music,l,e)})}
            </div>
          `:h`
            <!-- Single Room Focus View -->
            ${n?h`
                  <div class="m-room-hero">
                    <div class="m-rh-top">
                      <div>
                        <div class="m-rh-title">
                          <span>${n.name}</span>
                          <span class="pill ${n.occ?"occ":""}" style="height:24px;font-size:11px">
                            ${n.occ?"● 有人在房间":"○ 当前无人"}
                          </span>
                        </div>
                        <div class="m-rh-sub">温湿 ${Rt(n)} · ${t.roomRestMap[n.id]?"🌙 休息模式已开启（暂停自动亮灯与语音打扰）":"☀ 自动跟随与语音播报正常"}</div>
                      </div>
                      <button
                        class="chip-btn ${t.roomRestMap[n.id]?"pri":""}"
                        @click=${()=>e.onToggleRoomRest(n.id)}
                      >
                        ${t.roomRestMap[n.id]?"🌙 退出休息":"🌙 设为休息"}
                      </button>
                    </div>
                    <div class="m-rh-Presets">
                      <button
                        class="chip-btn"
                        @click=${()=>e.onSceneClick({id:"r_bright",name:"本房明亮",desc:"85% 4000K",room:n.id})}
                      >
                        ☀ 明亮会客
                      </button>
                      <button
                        class="chip-btn"
                        @click=${()=>e.onSceneClick({id:"r_cozy",name:"本房柔和",desc:"35% 2700K",room:n.id})}
                      >
                        🕯 柔和氛围
                      </button>
                      <button
                        class="chip-btn"
                        @click=${()=>e.onSceneClick({id:"r_off",name:"关闭本房",desc:"除门锁外全关",room:n.id})}
                      >
                        ⏻ 本房全关
                      </button>
                    </div>
                  </div>
                `:$}

            <div class="m-tile-grid">
              ${t.devs.filter(a=>a.room===t.activeRoomId).map(a=>Tt(a,t.music,null,e))}
            </div>
          `}
    </div>
  `}function Ns(t,e){const i=t.inboxItems.filter(n=>!n.resolved).length+(t.curQ?1:0),s=t.activityChains.filter(n=>t.activityFilter==="ok"?n.status==="ok":t.activityFilter==="warn"?n.status!=="ok":!0);return h`
    <div class="m-tab-body">
      <!-- Sub-navigation aligned with V5 Admin UI (#activity / #inbox / Steward Chat) -->
      <div class="m-sub-seg">
        <button
          class="${t.stewardSub==="activity"?"on":""}"
          @click=${()=>e.onSelectStewardSub("activity")}
        >
          ⛓ 执行链路 (${t.activityChains.length})
        </button>
        <button
          class="${t.stewardSub==="inbox"?"on":""}"
          @click=${()=>e.onSelectStewardSub("inbox")}
        >
          📥 待处理 ${i>0?h`<span class="m-cnt-dot">${i}</span>`:$}
        </button>
        <button
          class="${t.stewardSub==="chat"?"on":""}"
          @click=${()=>e.onSelectStewardSub("chat")}
        >
          ✦ 问小智
        </button>
      </div>

      ${t.stewardSub==="activity"?h`
            <div class="m-sec-hd">
              <span>五步透明执行链路 (对齐 V5 #activity)</span>
              <span class="sub">严守真实物理回执 · 未知绝不伪装成功</span>
            </div>
            <div class="m-filter-row">
              <button
                class="m-fpill ${t.activityFilter==="all"?"on":""}"
                @click=${()=>e.onSelectActivityFilter("all")}
              >
                全部 (${t.activityChains.length})
              </button>
              <button
                class="m-fpill ${t.activityFilter==="ok"?"on":""}"
                @click=${()=>e.onSelectActivityFilter("ok")}
              >
                已回读确认 ✓
              </button>
              <button
                class="m-fpill ${t.activityFilter==="warn"?"on":""}"
                @click=${()=>e.onSelectActivityFilter("warn")}
              >
                未确认 / 安全拦截
              </button>
            </div>

            <div class="m-chain-list">
              ${s.map(n=>h`
                  <div class="m-chain-card ${n.status}">
                    <div class="m-cc-hd">
                      <div>
                        <span class="m-cc-room">${n.room}</span>
                        <span class="m-cc-title">${n.title}</span>
                      </div>
                      <span class="m-cc-status ${n.status}">${n.statusText}</span>
                    </div>
                    <div class="m-cc-time">${n.time} · 5 步全链路回执审计</div>
                    <div class="m-ladder">
                      <div class="m-step">
                        <span class="k">1. 触发源</span>
                        <span class="v">${n.trigger}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">2. 感知条件</span>
                        <span class="v">${n.condition}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">3. 管家决策</span>
                        <span class="v">${n.decision}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">4. 动作下发</span>
                        <span class="v code">${n.action}</span>
                      </div>
                      <div class="m-step">
                        <span class="k">5. 物理回执</span>
                        <span class="v ${n.status}">${n.receipt}</span>
                      </div>
                    </div>
                  </div>
                `)}
            </div>
          `:t.stewardSub==="inbox"?h`
              <div class="m-sec-hd">
                <span>待处理中心 (对齐 V5 #inbox)</span>
                <span class="sub">集中处理主动询问、习惯候选与设备离线告警</span>
              </div>
              ${t.curQ?h`
                    <div class="q m-q">
                      <div class="hd">
                        <span>💡 实时询问 · ${t.qCounter}</span>
                        <span>高优先级</span>
                      </div>
                      <div class="qt">${t.curQ.q}</div>
                      <div class="acts">
                        <button class="chip-btn pri" @click=${()=>e.onAnswerQuestion("yes")}>同意执行</button>
                        <button class="chip-btn" @click=${()=>e.onAnswerQuestion("later")}>稍后</button>
                        <button class="chip-btn" @click=${()=>e.onAnswerQuestion("no")}>忽略</button>
                      </div>
                    </div>
                  `:$}

              <div class="m-chain-list">
                ${t.inboxItems.map(n=>h`
                    <div class="m-inbox-card ${n.resolved?"resolved":""}">
                      <div class="m-ic-top">
                        <span class="m-ic-tag ${n.kind}">${n.tag}</span>
                        <span class="m-ic-time">${n.time}</span>
                      </div>
                      <div class="m-ic-title">${n.title}</div>
                      <div class="m-ic-desc">${n.desc}</div>
                      ${n.resolved?h`<div class="m-ic-done">✓ 已处理归档</div>`:h`
                            <div class="acts" style="display:flex;gap:8px;margin-top:6px">
                              <button class="chip-btn pri" @click=${()=>e.onResolveInbox(n.id,!0)}>
                                ${n.kind==="habit"?"✓ 采纳为固定规则":"✓ 已知晓并核对"}
                              </button>
                              <button class="chip-btn" @click=${()=>e.onResolveInbox(n.id,!1)}>
                                暂不处理
                              </button>
                            </div>
                          `}
                    </div>
                  `)}
              </div>
            `:h`
              <div class="m-sec-hd">
                <span>自然语言对话管家</span>
                <span class="sub">支持直接控设备、查状态、生成场景草稿</span>
              </div>
              <div class="m-chat-box">
                <div class="m-chat-msgs">
                  ${t.chatMessages.map(n=>h`
                      <div class="m-cmsg ${n.role}">
                        <div class="m-cbubble">${n.text}</div>
                        <div class="m-ctime">${n.role==="ai"?"✦ 小智管家":"我"} · ${n.time}</div>
                      </div>
                    `)}
                </div>
                <div class="m-chat-Prompts">
                  ${["把客厅主灯调到 50%","开启主卧休息模式","放点爵士乐","查看全屋亮灯状态"].map(n=>h`
                      <button class="m-cprompt" @click=${()=>e.onSendChat(n)}>${n}</button>
                    `)}
                </div>
                <div class="m-chat-input-row">
                  <input
                    class="settings-input"
                    placeholder="对小智说点什么，如：把客厅灯关掉…"
                    .value=${t.chatInput}
                    @input=${n=>e.onChatInput(n.target.value)}
                    @keydown=${n=>{n.key==="Enter"&&e.onSendChat()}}
                  />
                  <button class="chip-btn pri" style="height:42px;padding:0 16px" @click=${()=>e.onSendChat()}>
                    发送
                  </button>
                </div>
              </div>
            `}
    </div>
  `}function qs(t,e){const i=Object.values(t.roomRestMap).filter(Boolean).length;return h`
    <div class="m-tab-body">
      <!-- Natural Language Scene Draft Generator -->
      <div class="m-nl-card">
        <div class="m-nl-hd">
          <span>✦ 一句话生成 AI 场景草稿</span>
          <span class="pill" style="height:22px;font-size:10px">先草稿 · 审核后生效</span>
        </div>
        <div class="m-nl-desc">
          描述你想要的居家氛围，小智会自动解析房间与设备动作并生成「待审核草稿」，绝不未经确认私自改动家庭自动化。
        </div>
        <div class="m-nl-input-row">
          <input
            class="settings-input"
            placeholder="例如：每天22点半把主卧调成15%暖光并开24度睡眠空调"
            .value=${t.scenePromptInput}
            @input=${s=>e.onScenePromptInput(s.target.value)}
          />
          <button class="chip-btn pri" style="height:42px;padding:0 14px" @click=${()=>e.onCreateSceneDraft()}>
            生成草稿
          </button>
        </div>
        <div class="m-chat-Prompts" style="margin-top:6px">
          ${["观影微光：关主灯、灯带25%、关窗帘","专注办公：书房台灯85%冷白光、关客厅音乐"].map(s=>h`
              <button class="m-cprompt" @click=${()=>e.onCreateSceneDraft(s)}>+ ${s}</button>
            `)}
        </div>
      </div>

      <!-- Pending Scene Drafts -->
      ${t.sceneDrafts.length>0?h`
            <div class="m-sec-hd">
              <span>待审核 / 已生成场景草稿 (${t.sceneDrafts.length})</span>
              <span class="sub">对齐 /api/v1/ai-scenes/create-from-text</span>
            </div>
            <div class="m-chain-list">
              ${t.sceneDrafts.map(s=>h`
                  <div class="m-inbox-card">
                    <div class="m-ic-top">
                      <span class="m-ic-tag habit">${s.approved?"✓ 已批准进入场景库":"● 待主人审核草稿"}</span>
                      <span class="m-ic-time">AI 编排</span>
                    </div>
                    <div class="m-ic-title">${s.name}</div>
                    <div class="m-ic-desc">原始描述：“${s.prompt}”</div>
                    <div class="m-ic-desc" style="color:var(--primary);margin-top:2px">动作编排：${s.actionsSummary}</div>
                    <div class="acts" style="display:flex;gap:8px;margin-top:6px">
                      ${s.approved?$:h`
                            <button class="chip-btn pri" @click=${()=>e.onApproveSceneDraft(s.id)}>
                              ✓ 批准并加入常用场景
                            </button>
                          `}
                      <button class="chip-btn" @click=${()=>e.onDeleteSceneDraft(s.id)}>删除</button>
                    </div>
                  </div>
                `)}
            </div>
          `:$}

      <!-- Full Scenes Grid -->
      <div class="m-sec-hd">
        <span>全屋常用场景 (${t.scenes.length})</span>
        <span class="sub">离家与全屋关灯需按住 1 秒防误触</span>
      </div>
      <div class="m-scene-grid">
        ${t.scenes.map(s=>{const n=t.holdProgressMap[s.id]||0,r=Xt(s);return h`
            <div
              class="scene m-scene-card"
              data-scene="${s.id}"
              @pointerdown=${o=>{s.hold&&e.onSceneHoldPointerDown(s,o)}}
              @click=${()=>{s.hold||e.onSceneClick(s)}}
            >
              <div class="bar" style="width:${n}%"></div>
              <div class="s-top">
                <div class="s-ico" style="color:${r.color}">${Zt(s.id)}</div>
                <span class="s-tag">${r.tag}</span>
              </div>
              <div>
                <div class="s-name">${s.name}</div>
                <div class="s-desc">${s.desc}</div>
              </div>
            </div>
          `})}
      </div>

      <!-- V5 #auto Strategy Summary -->
      <div class="m-sec-hd">
        <span>管家主动策略摘要 (对齐 V5 #auto)</span>
        <span class="sub">无需复杂流程图 · 透明可控</span>
      </div>
      <div class="m-strategy-list">
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🚶 进出房间灯光跟随</div>
            <div class="m-st-desc">检测到有人进入且照度低于 40lx 自动缓亮；无人 5 分钟后自动缓灭</div>
          </div>
          <span class="pill occ">运行中</span>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🌙 房间休息免打扰保护</div>
            <div class="m-st-desc">
              当前已有 ${i} 个房间开启休息模式，休息房间内暂停主动亮灯与 TTS 播报
            </div>
          </div>
          <span class="pill">${i} 间开启</span>
        </div>
      </div>
    </div>
  `}function Se(t,e,i,s,n,r){const o=i?i.name:e,a=i?i.offline?"设备离线":i.sub||"状态未知":s,l=i&&!i.offline?"ok":"";return h`
    <div class="m-gcard" @click=${()=>r==null?void 0:r()}>
      <div class="m-gc-top">
        <span class="m-gc-name">${t} ${o}</span>
        <span class="m-badge lock">安全只读</span>
      </div>
      <div class="m-gc-val ${l}">${a}</div>
      <div class="m-gc-meta">${i?"以网关实时回读为准":n}</div>
    </div>
  `}function Dt(t,e){return t.find(i=>i.type==="sensor"&&e.some(s=>i.name.includes(s)||i.id.includes(s)))||null}function js(t,e){const i=t.devs.find(r=>r.type==="lock")||null,s=Dt(t.devs,["水","water","leak"]),n=Dt(t.devs,["燃","烟","gas","smoke"]);return h`
    <div class="m-guard-grid">
      ${Se("🔒","智能门锁",i,"未接入实时门锁","请在管理端接入后查看",i?()=>e.onOpenSheet(i.id):void 0)}
      ${Se("📷","视觉与猫眼监控",null,"未接入中控屏实时摘要","请在管理端「边缘视觉」查看 Frigate 实时状态")}
      ${Se("💧","水阀与水浸传感器",s,"未接入实时传感器","暂无已纳管水浸传感器")}
      ${Se("🔥","燃气与烟雾传感器",n,"未接入实时传感器","暂无已纳管燃气/烟雾传感器")}
    </div>
  `}function Gs(t,e){return h`
      <!-- Host Connection & Accessibility Card -->
      <div class="m-sec-hd">
        <span>主机连接与显示偏好</span>
        <span class="sub">与如影中控屏共享网关令牌</span>
      </div>
      <div class="m-strategy-list">
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">👵 长辈大字关怀模式</div>
            <div class="m-st-desc">放大手机端字号与触控按钮，精简次要参数展示</div>
          </div>
          <button class="tgl ${t.elderMode?"on":""}" @click=${e.onToggleElderMode}></button>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🏠 默认家庭与切换（当前：${t.currentHouseholdName||"我的家"}）</div>
            <div class="m-st-desc">
              打开手机端自动直达默认家庭；进入后可随时切换家庭或更改下次默认进入的家庭
            </div>
          </div>
          <button
            class="chip-btn pri"
            @click=${()=>{var i;return(i=e.onOpenHouseholdSheet)==null?void 0:i.call(e)}}
          >
            切换家庭
          </button>
        </div>
        <div class="m-strat-item">
          <div>
            <div class="m-st-title">🔗 家庭网关配对与系统设置</div>
            <div class="m-st-desc">状态：${t.netLabel} · 支持局域网直连与远程中继</div>
          </div>
          <button class="chip-btn pri" @click=${e.onOpenSettings}>打开配置</button>
        </div>
      </div>
  `}function Us(t){return t.netLabel.includes("云端")?t.netLabel:t.netTone==="ok"?"在家直连":t.netLabel}function Vs(t,e){const i=Kt(t.music),s=Yt(t.music);return h`
    <div class="m-tab-body">
      <!-- V5 r3 Security & Water/Gas Read-Only Status Board -->
      <div class="m-sec-hd">
        <span>安防与水电燃气看板 (V5 r3 只读契约)</span>
        <span class="sub">严格只读 · 零误触防线</span>
      </div>
      <div class="m-guard-banner">
        <div class="m-gb-ico">🛡</div>
        <div>
          <div class="m-gb-title">全屋安防与水电气处于受保护状态</div>
          <div class="m-gb-sub">
            为防止手机口袋误触或远场语音误解锁，门锁、摄像头、总水阀与燃气热水器遵循 V5 <b>r3 安全只读契约</b>，仅展示实时回读状态。
          </div>
        </div>
      </div>

      ${js(t,e)}

      <!-- Full Mobile Multi-Zone Music Player -->
      <div class="m-sec-hd">
        <span>全屋多房间音乐 (Music Assistant)</span>
        <span class="sub">${t.music.source}</span>
      </div>
      <div class="m-music-card">
        <div class="m-mc-top">
          <div class="m-mc-art" style="background:${i.color}">♪</div>
          <div style="flex:1;min-width:0">
            <div class="m-mc-tag">${i.name}</div>
            <div class="m-mc-title">${s.t}</div>
            <div class="m-mc-sub">${s.a} · ${Ct(t.music.pos)} / ${Ct(t.music.dur)}</div>
          </div>
          <div class="m-mc-ctrls">
            <button class="ibtn" style="width:38px;height:38px" @click=${()=>e.onMusicAction("prev")}>⏮</button>
            <button
              class="ibtn"
              style="width:44px;height:44px;background:var(--primary);color:#fff;border:none"
              @click=${()=>e.onMusicAction("toggle")}
            >
              ${t.music.playing?"⏸":"▶"}
            </button>
            <button class="ibtn" style="width:38px;height:38px" @click=${()=>e.onMusicAction("next")}>⏭</button>
          </div>
        </div>

        <div class="m-room-pills" style="padding:2px 0">
          ${t.music.playlists.map(n=>h`
              <button
                class="m-rpill ${t.music.playlistId===n.id?"active":""}"
                @click=${()=>e.onSelectPlaylist(n.id)}
              >
                ♪ ${n.name}
              </button>
            `)}
        </div>

        <div style="font-size:11px;color:var(--text2);margin-top:2px">播放房间分组（点按加入或退出）：</div>
        <div class="m-zone-chips">
          ${t.music.zones.map(n=>h`
              <button
                class="m-zchip ${n.joined?"on":""}"
                ?disabled=${!n.online}
                @click=${()=>e.onToggleMusicZone(n.room)}
              >
                <span>${n.name}</span>
                <span>${n.online?n.joined?`● ${n.vol}%`:"未加入":"离线"}</span>
              </button>
            `)}
        </div>
      </div>

      ${Gs(t,e)}
    </div>
  `}function Ws(t,e){if(!t.householdSheetOpen)return $;const i=t.households||[];return h`
    <div
      class="sheet-mask open"
      @click=${s=>{var n;s.target===s.currentTarget&&((n=e.onCloseHouseholdSheet)==null||n.call(e))}}
    >
      <div class="sheet" style="gap:12px;padding:20px 18px 26px">
        <div class="sheet-hd">
          <div>
            <div class="tt" style="font-size:17px;font-weight:800">切换家庭与默认家庭</div>
            <div class="sub" style="margin-top:2px">下次打开手机端将直接进入标记为「★ 默认家庭」的主机</div>
          </div>
          <button class="ibtn m-ibtn" @click=${()=>{var s;return(s=e.onCloseHouseholdSheet)==null?void 0:s.call(e)}}>✕</button>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;max-height:56vh;overflow-y:auto">
          ${i.map(s=>{const n=s.gateways[0];return h`
              <div
                class="m-inbox-card"
                style="border-color:${s.is_current?"var(--primary)":"var(--line)"}"
              >
                <div class="m-ic-top">
                  <span class="m-ic-tag">
                    ${s.is_default?"★ 默认家庭":s.role==="owner"?"家庭所有者":"家庭成员"}
                  </span>
                  <span class="m-ic-time">${s.is_current?"● 当前所在":""}</span>
                </div>
                <div class="m-ic-title">${s.name}</div>
                ${s.gateways.length===0?h`<div class="m-ic-desc">该家庭暂无已绑定主机</div>`:s.gateways.map(r=>h`
                        <div
                          style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:6px;border-top:1px solid var(--line);margin-top:4px"
                        >
                          <div>
                            <div style="font-size:13px;font-weight:700">${r.display_name}</div>
                            <div style="font-size:11px;color:${r.online?"var(--ok)":"var(--text3)"}">
                              ${r.online?"● 主机在线":"○ 主机离线"}
                              ${r.is_default?" · 默认进入主机":""}
                            </div>
                          </div>
                          <div style="display:flex;gap:6px">
                            ${!s.is_default||!r.is_default?h`
                                  <button
                                    class="chip-btn ${r.is_current?"pri":""}"
                                    ?disabled=${t.switchingHousehold}
                                    @click=${()=>{var o;return(o=e.onSwitchHousehold)==null?void 0:o.call(e,s.id,r.id,!0)}}
                                  >
                                    ${r.is_current?"★ 设为默认家庭":"进入并设为默认"}
                                  </button>
                                `:$}
                            ${r.is_current?$:h`
                                  <button
                                    class="chip-btn pri"
                                    ?disabled=${!r.online||t.switchingHousehold}
                                    @click=${()=>{var o;return(o=e.onSwitchHousehold)==null?void 0:o.call(e,s.id,r.id,!1)}}
                                  >
                                    ${t.switchingHousehold?"切换中…":"仅本次进入"}
                                  </button>
                                `}
                          </div>
                        </div>
                      `)}
                ${$}
              </div>
            `})}
        </div>
      </div>
    </div>
  `}function Qs(t,e){const i=Yt(t.music),s=t.music.zones.filter(o=>o.joined&&o.online).length,n=t.inboxItems.filter(o=>!o.resolved).length+(t.curQ?1:0),r=t.currentHouseholdName||"我的家";return h`
    <div class="m-shell ${t.elderMode?"elder":""}">
      <!-- Mobile Sticky Header -->
      <header class="m-header">
        <button
          class="m-brand"
          style="background:transparent;border:none;padding:0;text-align:left;cursor:pointer;color:inherit"
          title="点击切换家庭或设置默认家庭"
          @click=${()=>{var o;return(o=e.onOpenHouseholdSheet)==null?void 0:o.call(e)}}
        >
          <div class="dot" style="width:28px;height:28px;border-radius:9px;font-size:13px">✦</div>
          <div>
            <div class="m-b-title" style="display:flex;align-items:center;gap:4px">
              <span>${r}</span>
              <span style="font-size:11px;color:var(--primary)">▾</span>
            </div>
            <div class="m-b-sub">${t.greetingText}</div>
          </div>
        </button>
        <div class="m-hdr-right">
          <div class="status-pill" title="网关连接状态">
            <span class="sdot ${t.netTone==="warn"?"warn":t.netTone==="bad"?"bad":""}"></span>
            <span>${Us(t)}</span>
          </div>
          <button class="ibtn m-ibtn" title="切换深浅色主题" @click=${e.onToggleTheme}>
            ${t.themeMode==="dark"?"☀":"☾"}
          </button>
          <button
            class="ibtn m-ibtn"
            title="切换至如影墙面中控屏横屏布局"
            @click=${e.onSwitchToWallPanel}
          >
            🖥
          </button>
        </div>
      </header>

      <!-- Scrollable Tab Viewport -->
      <main class="m-viewport">
        ${t.tab==="home"?Hs(t,e):t.tab==="steward"?Ns(t,e):t.tab==="auto"?qs(t,e):Vs(t,e)}
      </main>

      <!-- Floating Mini Music Bar + Glowing Xiaozhi Voice Trigger -->
      <div class="m-float-dock">
        <div
          class="m-mini-player ${t.music.playing&&t.music.linked?"playing":""}"
          @click=${()=>e.onSelectTab("guard")}
        >
          <span class="eq"><i></i><i></i><i></i></span>
          <div class="m-mp-info">
            <div class="m-mp-title">${i.t}</div>
            <div class="m-mp-sub">
              ${t.music.playing?`播放中 · ${s} 个房间`:"已暂停 · 点按进入音乐"}
            </div>
          </div>
          <button
            class="m-mp-btn"
            title="播放/暂停"
            @click=${o=>{o.stopPropagation(),e.onMusicAction("toggle")}}
          >
            ${t.music.playing?"⏸":"▶"}
          </button>
          <button
            class="m-mp-btn"
            title="下一首"
            @click=${o=>{o.stopPropagation(),e.onMusicAction("next")}}
          >
            ⏭
          </button>
        </div>

        <button class="m-voice-fab" title="唤醒小智语音管家" @click=${e.onOpenVoice}>
          <div class="orb" style="width:32px;height:32px"></div>
          <span>叫小智</span>
        </button>
      </div>

      <!-- 4-Tab Bottom Navigation Bar -->
      <nav class="m-tabbar" role=" navigation" aria-label="手机端底部导航">
        <button class="m-tab-btn ${t.tab==="home"?"active":""}" @click=${()=>e.onSelectTab("home")}>
          <span class="ico">🏠</span>
          <span class="lbl">家</span>
        </button>
        <button class="m-tab-btn ${t.tab==="steward"?"active":""}" @click=${()=>e.onSelectTab("steward")}>
          <span class="ico">
            ✦
            ${n>0?h`<i class="m-nav-dot"></i>`:$}
          </span>
          <span class="lbl">管家与记录</span>
        </button>
        <button class="m-tab-btn ${t.tab==="auto"?"active":""}" @click=${()=>e.onSelectTab("auto")}>
          <span class="ico">⚡</span>
          <span class="lbl">场景与自动</span>
        </button>
        <button class="m-tab-btn ${t.tab==="guard"?"active":""}" @click=${()=>e.onSelectTab("guard")}>
          <span class="ico">🛡</span>
          <span class="lbl">守护与音乐</span>
        </button>
      </nav>

      ${Ws(t,e)}
    </div>
  `}var Js=Object.defineProperty,Zs=Object.getOwnPropertyDescriptor,_=(t,e,i,s)=>{for(var n=s>1?void 0:s?Zs(e,i):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(n=(s?o(e,i,n):o(n))||n);return s&&n&&Js(e,i,n),n};function Xs(){return typeof kt=="function"?kt():{rooms:[],devs:[],scenes:[],music:{linked:!0,source:"Music Assistant · 本地无损",playing:!0,shuffle:!1,sleepMin:0,ducked:!1,receipt:null,playlistId:"jazz",trackIdx:0,pos:84,dur:228,masterVol:38,zones:[],playlists:[{id:"jazz",name:"爵士",desc:"",color:"#7C8CFF",tag:"JAZZ",tracks:[{t:"Blue in Green",a:"Miles Davis",dur:228}]}]},questions:[],feed:{txt:"",undone:!1,muted:!1}}}let b=class extends q{constructor(){super(...arguments),this.activeRoomId="all",this.themeMode="dark",this.clockText="20:36",this.dateText="11月4日 · 星期三",this.greetingText="晚上好 · 全屋舒适",this._initData=Xs(),this.rRooms=this._initData.rooms,this.rDevs=this._initData.devs,this.rScenes=this._initData.scenes,this.rMusic=this._initData.music,this.rQuestions=this._initData.questions,this.qIdx=0,this.rFeed=this._initData.feed,this.sheetDevId=null,this.holdProgressMap={},this.lockHoldPct=0,this.voiceModalOpen=!1,this.voiceTranscript="正在听你说…",this.voiceStageIdx=0,this.voiceReply="",this.isAmbientMode=!1,this.showSettingsDrawer=!1,this.settingsTab="display",this.screenBriPct=78,this.saverTimeoutMin=1,this.ttsVolPct=72,this.wakeEnabled=!0,this.wakeSensitivity="mid",this.musicDuckEnabled=!0,this._initMobile=typeof Et=="function"?Et():{activityChains:[],inboxItems:[],sceneDrafts:[],chatMessages:[]},this._manualLayoutOverride=null,this.isMobileLayout=!1,this.mobileTab="home",this.mobileStewardSub="activity",this.mobileActivityFilter="all",this.mobileElderMode=!1,this.roomRestMap={master:!1,living:!1},this.mobileActivityChains=this._initMobile.activityChains,this.mobileInboxItems=this._initMobile.inboxItems,this.mobileSceneDrafts=this._initMobile.sceneDrafts,this.mobileScenePromptInput="",this.mobileChatMessages=this._initMobile.chatMessages,this.mobileChatInput="",this.currentHouseholdName="我的家",this.mobileHouseholds=[{id:"local-home",name:"我的家",role:"owner",is_current:!0,is_default:!0,gateways:[{id:"local-gw",display_name:"当前家庭主机",online:!0,is_current:!0,is_default:!0}]}],this.householdSheetOpen=!1,this.switchingHousehold=!1,this.aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],frigateEvents:[],criticalEvent:null,presenceState:{}},this.devices={},this.energyStats=[],this.activeDetailDevice=null,this.gatewayUrlInput="",this.pairingTokenInput="",this.pairingBusy=!1,this.pairingHint="",this.pairingExpressStatus="idle",this.pairingQrDataUrl="",this.connectionState="connecting",this.feedStatus={},this.voiceStage="idle",this.voiceReplyText="",this.wakewordEnabled=!1,this.scenes=[],this.pendingDeviceControlConfirmation=null,this.isConfirmingDeviceControl=!1,this.actionNotice=null,this.dueReminderAlert=null,this._duePushController=new Ls({getGatewayUrl:()=>L.getGatewayUrl(),isCloudTunnelHost:()=>this._isCloudSupportTunnelHost(),getTtsVolumeRatio:()=>this.ttsVolPct/100,onAlertTriggered:t=>{this.isAmbientMode=!1,this._resetIdleTimer(),this.dueReminderAlert=t}}),this.voicePipeline=null,this.idleTimer=null,this.clockTimer=null,this.musicTimer=null,this.liveSyncTimer=null,this.expressWatch=new _s,this.lastLiveSyncAt=0,this._liveSyncGeneration=0,this._liveSyncAbortController=null,this._unsubscribeStateManager=null,this._unsubscribeAuthRequired=null,this.voiceDemoTimers=[],this.actionNoticeTimer=null,this.deviceRefreshTimers=new Set,this._prevMusicPlaying=!1,this._handleVisibilityChange=()=>{if(!(typeof document>"u")){if(document.visibilityState==="hidden"){this.liveSyncTimer&&(clearInterval(this.liveSyncTimer),this.liveSyncTimer=null);return}this._startLiveSyncTimer(),this._fetchLiveGatewayData()}},this._dismissAmbientMode=()=>{this.isAmbientMode=!1,Date.now()-this.lastLiveSyncAt>=3e4&&this._fetchLiveGatewayData()},this._acknowledgeDueReminderModal=()=>{const t=this.dueReminderAlert;this.dueReminderAlert=null,this._duePushController.acknowledgeSeen((t==null?void 0:t.deliveryId)||"")},this._snoozeDueReminderModal=()=>{const t=this.dueReminderAlert;this.dueReminderAlert=null,t&&this._duePushController.snooze(t,5)},this._syncViewportLayoutMode=()=>{var i;if(typeof window>"u")return;if(this._manualLayoutOverride){this.isMobileLayout=this._manualLayoutOverride==="mobile";return}const t=new URLSearchParams(((i=window.location)==null?void 0:i.search)||""),e=(t.get("view")||t.get("mode")||"").toLowerCase();if(e==="mobile"||e==="phone"){this.isMobileLayout=!0;return}if(e==="wall"||e==="screen"||e==="panel"){this.isMobileLayout=!1;return}this.isMobileLayout=(window.innerWidth||1280)<=820},this._handleKeyDown=t=>{this._resetIdleTimer(),t.key==="Escape"&&(this.sheetDevId=null,this.showSettingsDrawer=!1,this.voiceModalOpen&&this._closeVoiceOverlay(),this.isAmbientMode&&(this.isAmbientMode=!1))},this._resetIdleTimer=()=>{typeof window>"u"||(this.idleTimer&&clearTimeout(this.idleTimer),this.idleTimer=window.setTimeout(()=>{!this.voiceModalOpen&&!this.sheetDevId&&!this.showSettingsDrawer&&(this.isAmbientMode=!0)},6e4))},this._audioCtx=null,this._audioChordTimer=null,this._streamAudioEl=null,this._handleTilePointerDown=(t,e)=>{if(t.offline||t.type==="sensor")return;if(t.type==="speaker"){this._handleSpeakerTileGesture(t.room,e);return}const i=e.currentTarget,s=e.clientX,n=e.clientY;let r=!1,o=!1;const a=i.getBoundingClientRect(),l=t.type==="light"&&!!t.dimmable,c=window.setTimeout(()=>{r||(o=!0,this.sheetDevId=t.id)},420),f=g=>{const v=g.clientX-s,d=g.clientY-n;if((Math.abs(v)>8||Math.abs(d)>8)&&(r=!0,clearTimeout(c)),r&&l){const p=Math.max(5,Math.min(100,Math.round((g.clientX-a.left)/a.width*100)));t.on=!0,t.bri=p,this.rDevs=[...this.rDevs]}},m=()=>{clearTimeout(c),window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",m),!o&&(r&&l?this._sendDevCommand(t,()=>{},{forceBri:!0}):(!r||!l)&&this._toggleDev(t.id))};window.addEventListener("pointermove",f),window.addEventListener("pointerup",m)},this._webSpeechWakeRecognizer=null,this._openVoiceOverlay=()=>{this.voiceModalOpen=!0,this._prevMusicPlaying=this.rMusic.linked&&this.rMusic.playing,this._prevMusicPlaying&&(this.rMusic={...this.rMusic,ducked:!0},this._syncWebAudioEngine(this.rMusic)),this.voiceStageIdx=0,this.voiceTranscript="正在听你说…",this.voiceReply="",this._initVoiceAndWakeEngines(),this.connectionState==="connected"&&this.voicePipeline?this.voicePipeline.start().catch(t=>{const e=t instanceof Error?t.message:String(t||"语音通道启动失败");this.voiceTranscript="语音采集未就绪",this.voiceReply=`语音启动失败：${e}（未执行任何控制动作）`}):(this.voiceTranscript="网关未连接或语音服务未初始化",this.voiceReply="当前无法启动语音识别，请确认中控屏已连接网关并授予麦克风权限。")},this._closeVoiceOverlay=()=>{this.voiceModalOpen=!1,this.voiceDemoTimers.forEach(t=>clearTimeout(t)),this.voiceDemoTimers=[],this.rMusic.ducked&&(this.rMusic={...this.rMusic,ducked:!1},this._syncWebAudioEngine(this.rMusic)),this.voicePipeline&&this.voicePipeline.stop()}}_startLiveSyncTimer(){typeof window>"u"||this.liveSyncTimer!==null||(this.liveSyncTimer=window.setInterval(()=>{typeof document<"u"&&document.visibilityState==="hidden"||this.isAmbientMode&&Date.now()-this.lastLiveSyncAt<3e5||this._fetchLiveGatewayData()},3e4))}connectedCallback(){var e,i,s,n,r,o;if(super.connectedCallback(),typeof window>"u")return;const t=L;(e=t==null?void 0:t.pauseBackgroundPolling)==null||e.call(t),this.gatewayUrlInput=((i=t==null?void 0:t.getGatewayUrl)==null?void 0:i.call(t))||"",this._tickClock(),this.clockTimer=window.setInterval(()=>this._tickClock(),1e3),this.musicTimer=window.setInterval(()=>this._tickMusic(),1e3),this._startLiveSyncTimer(),this._resetIdleTimer(),window.addEventListener("pointerdown",this._resetIdleTimer,{passive:!0}),window.addEventListener("keydown",this._handleKeyDown),window.addEventListener("resize",this._syncViewportLayoutMode),document.addEventListener("visibilitychange",this._handleVisibilityChange),this._syncViewportLayoutMode(),t&&(typeof t.getConnectionState=="function"&&(this.connectionState=t.getConnectionState()),typeof t.getFeedStatus=="function"&&(this.feedStatus=t.getFeedStatus()),(s=this._unsubscribeStateManager)==null||s.call(this),this._unsubscribeStateManager=((n=t.subscribe)==null?void 0:n.call(t,(a,l,c,f,m,g,v)=>{if(Array.isArray(a)){const d={};a.forEach(p=>{(p!=null&&p.id||p!=null&&p.entity_id)&&(d[p.entity_id||p.id]=p)}),this.devices=d}else a&&typeof a=="object"&&(this.devices={...a});l&&typeof l=="object"&&(this.aiState={...l},l.lastAction&&(this.rFeed={txt:l.lastAction,undone:!1,muted:!1})),Array.isArray(c)&&(this.energyStats=[...c]),v&&typeof v=="object"&&(this.feedStatus={...v}),this._syncGatewayToRedesign()}))??null,(r=this._unsubscribeAuthRequired)==null||r.call(this),this._unsubscribeAuthRequired=((o=t.subscribeAuthorizationRequired)==null?void 0:o.call(t,()=>{this._handleGatewayAuthFailure(401)}))??null,L.refreshManagedDevices().catch(()=>{})),this._ensurePairingWatchIfNeeded(),this._fetchLiveGatewayData(),this._loadCloudHouseholds(),this._initVoiceAndWakeEngines(),this._duePushController.start()}disconnectedCallback(){super.disconnectedCallback(),this._duePushController.stop(),this.expressWatch.stop(),this._liveSyncGeneration+=1,this._liveSyncAbortController&&(this._liveSyncAbortController.abort(),this._liveSyncAbortController=null),this._unsubscribeStateManager&&(this._unsubscribeStateManager(),this._unsubscribeStateManager=null),this._unsubscribeAuthRequired&&(this._unsubscribeAuthRequired(),this._unsubscribeAuthRequired=null);for(const t of this.deviceRefreshTimers)clearTimeout(t);if(this.deviceRefreshTimers.clear(),this.actionNoticeTimer!==null&&(clearTimeout(this.actionNoticeTimer),this.actionNoticeTimer=null),this.voiceDemoTimers.forEach(t=>clearTimeout(t)),this.voiceDemoTimers=[],this._audioChordTimer!==null&&(clearInterval(this._audioChordTimer),this._audioChordTimer=null),this._streamAudioEl&&(this._streamAudioEl.pause(),this._streamAudioEl=null),this._audioCtx&&(this._audioCtx.close().catch(()=>{}),this._audioCtx=null),this.voicePipeline&&this.voicePipeline.stop(),this._webSpeechWakeRecognizer){try{this._webSpeechWakeRecognizer.onend=null,this._webSpeechWakeRecognizer.stop()}catch{}this._webSpeechWakeRecognizer=null}typeof window>"u"||(this.clockTimer&&(clearInterval(this.clockTimer),this.clockTimer=null),this.musicTimer&&(clearInterval(this.musicTimer),this.musicTimer=null),this.liveSyncTimer&&(clearInterval(this.liveSyncTimer),this.liveSyncTimer=null),this.idleTimer&&(clearTimeout(this.idleTimer),this.idleTimer=null),window.removeEventListener("pointerdown",this._resetIdleTimer),window.removeEventListener("keydown",this._handleKeyDown),window.removeEventListener("resize",this._syncViewportLayoutMode),typeof document<"u"&&document.removeEventListener("visibilitychange",this._handleVisibilityChange))}_canManageRoomRestViaGateway(){return this._isCloudSupportTunnelHost()}async _toggleRoomRestViaGateway(t,e,i){var s;if(!this._canManageRoomRestViaGateway()){this.roomRestMap={...this.roomRestMap,[t]:i};return}try{const n=L.getGatewayUrl(),r=await fetch(`${n}/api/v1/rest?space_id=${encodeURIComponent(e)}`,{headers:{Accept:"application/json"}}),o=await this._readGatewayJsonResponse(r),a=Number(o.revision);if(!Number.isInteger(a)||a<0)throw new Error("rest_revision_unavailable");const c=(s=(await this._postGatewayJson("/api/v1/rest/toggle",{space_id:e,expected_revision:a})).state)==null?void 0:s.active;typeof c=="boolean"&&(this.roomRestMap={...this.roomRestMap,[t]:c})}catch(n){this.roomRestMap={...this.roomRestMap,[t]:i},this._showExecutionFailure(n)}}_toggleRoomRestMode(t){if(this.connectionState==="connected"&&!this._canManageRoomRestViaGateway()){this.rFeed={txt:"🔒 局域网屏端会话仅开放受控设备操作，房间休息模式请通过管理端或业主手机开启。",undone:!1,muted:!1};return}const e=!!this.roomRestMap[t],i=!e;this.roomRestMap={...this.roomRestMap,[t]:i};const s=this.rRooms.find(r=>r.id===t),n=(s==null?void 0:s.name)||t;this.rFeed={txt:i?`🌙 已请求开启「${n}」休息免打扰模式：暂停该房间主动亮灯与语音打扰。`:`☀ 已请求关闭「${n}」休息模式：恢复正常灯光跟随与管家播报。`,undone:!1,muted:!1},this.connectionState==="connected"&&this._toggleRoomRestViaGateway(t,(s==null?void 0:s.gatewaySpaceId)||t,e)}_appendMobileActivityChain(t){const e=new Date,i=`${String(e.getHours()).padStart(2,"0")}:${String(e.getMinutes()).padStart(2,"0")}:${String(e.getSeconds()).padStart(2,"0")}`,s={...t,id:`act_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,time:i};this.mobileActivityChains=[s,...this.mobileActivityChains.slice(0,19)]}_handleCreateMobileSceneDraft(t){const e=(t??this.mobileScenePromptInput).trim();if(!e)return;const i=e.length>10?`${e.slice(0,10)}…`:e,s={id:`draft_${Date.now()}`,name:`AI 草稿 · ${i}`,prompt:e,actionsSummary:"已解析房间与设备动作链 · 待主人确认后生效",approved:!1};this.mobileSceneDrafts=[s,...this.mobileSceneDrafts],this.mobileScenePromptInput="",this.rFeed={txt:`✦ 已根据“${e}”生成待审核场景草稿，请在「场景与自动」中确认启用。`,undone:!1,muted:!1},this.connectionState==="connected"&&this._postGatewayJson("/api/v1/ai-scenes/create-from-text",{text:e,auto_approve:!1}).catch(n=>{this._showExecutionFailure(n)})}_handleSendMobileChat(t){const e=(t??this.mobileChatInput).trim();if(!e)return;const i=new Date,s=`${String(i.getHours()).padStart(2,"0")}:${String(i.getMinutes()).padStart(2,"0")}`;this.mobileChatMessages=[...this.mobileChatMessages,{role:"user",text:e,time:s}],this.mobileChatInput="";let n="已收到你的指令，小智正在为你核对全屋状态。";if(e.includes("休息模式")){const r=this.rRooms.find(o=>e.includes(o.name))||this.rRooms.find(o=>o.id==="master")||this.rRooms[0];r&&(this._toggleRoomRestMode(r.id),n=`✓ 已为你切换「${r.name}」的休息免打扰模式，物理状态已同步。`)}else if(e.includes("亮灯状态")||e.includes("几盏灯")){const r=this.rDevs.filter(o=>o.type==="light"&&o.on&&!o.offline);n=r.length>0?`当前共有 ${r.length} 盏灯亮起：${r.map(o=>o.name).join("、")}。`:"当前全屋所有照明均已关闭。"}else{const r=this._tryMatchMusicVoiceCommand(e);r?n=`✓ ${r}`:(this._executeWebWakeFreeCommand(`帮我${e}`),n=`✓ ${this.rFeed.txt}`)}this.mobileChatMessages=[...this.mobileChatMessages,{role:"ai",text:n,time:s}]}_tickClock(){const t=new Date,e=String(t.getHours()).padStart(2,"0"),i=String(t.getMinutes()).padStart(2,"0");this.clockText=`${e}:${i}`;const s=["日","一","二","三","四","五","六"][t.getDay()];this.dateText=`${t.getMonth()+1}月${t.getDate()}日 · 星期${s}`;const n=t.getHours(),r=n<6?"夜深了":n<11?"早上好":n<14?"中午好":n<18?"下午好":"晚上好";this.greetingText=`${r} · 全屋舒适`}_tickMusic(){if(!this.rMusic.linked||!this.rMusic.playing)return;const t=(this.rMusic.pos+1)%Math.max(1,this.rMusic.dur);this.rMusic={...this.rMusic,pos:t}}_applyGatewayEntityOverlay(t,e,i,s){var r,o,a;const n=String(e.state).toLowerCase();t.entityId=i,t.on=!["off","unavailable","unknown","closed","idle","standby"].includes(n),t.offline=n==="unavailable",s==="light"&&(t.dimmable=!!t.dimmable||Lt(e,s),t.supportsCt=!!t.supportsCt||Ft(e,s)),typeof((r=e.attributes)==null?void 0:r.brightness)=="number"&&(t.bri=Math.round(e.attributes.brightness/255*100)),typeof((o=e.attributes)==null?void 0:o.temperature)=="number"&&(t.temp=e.attributes.temperature),typeof((a=e.attributes)==null?void 0:a.current_position)=="number"&&(t.pos=e.attributes.current_position)}_syncGatewayToRedesign(){const t=Object.values(this.devices);if(!t.length)return;const e=[...this.rDevs];for(const i of t){const s=String(i.entity_id||i.id||""),n=s.split(".")[0];if(!["light","climate","cover","switch","fan","lock","media_player"].includes(n))continue;const r=e.find(o=>{var a;return o.entityId===s||o.name===((a=i.attributes)==null?void 0:a.friendly_name)||o.name===i.name});r&&this._applyGatewayEntityOverlay(r,i,s,n)}this.rDevs=e}_extractGatewayList(t,e){return Array.isArray(t)?t:(t==null?void 0:t[e])||(t==null?void 0:t.items)||[]}_isCloudSupportTunnelHost(){var e;if(typeof window>"u")return!1;const t=(((e=window.location)==null?void 0:e.hostname)||"").toLowerCase();return/^sa-[a-z0-9]{32}\./.test(t)}async _loadCloudHouseholds(){if(!(!this._isCloudSupportTunnelHost()||typeof fetch!="function"))try{const t=await fetch("/__smartagent/households",{headers:{Accept:"application/json"},cache:"no-store"});if(!t.ok)return;const e=await t.json();if(Array.isArray(e==null?void 0:e.households)&&e.households.length>0){this.mobileHouseholds=e.households;const i=e.households.find(s=>s.is_current)||e.households[0];i!=null&&i.name&&(this.currentHouseholdName=i.name)}}catch{}}async _switchCloudHousehold(t,e,i){if(!this._isCloudSupportTunnelHost()){this.mobileHouseholds=this.mobileHouseholds.map(n=>({...n,is_default:i?n.id===t:n.is_default,is_current:n.id===t,gateways:n.gateways.map(r=>({...r,is_default:i?r.id===e:r.is_default,is_current:r.id===e}))}));const s=this.mobileHouseholds.find(n=>n.id===t);s&&(this.currentHouseholdName=s.name),this.householdSheetOpen=!1,this.rFeed={txt:i?`✓ 已将「${this.currentHouseholdName}」设为默认家庭，下次打开手机端将直接进入。`:`✓ 已切换至「${this.currentHouseholdName}」。`,undone:!1,muted:!1};return}this.switchingHousehold=!0;try{const s=await fetch("/__smartagent/switch-household",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({household_id:t,gateway_id:e,set_default:i})});if(!s.ok){this._showActionNotice("切换家庭失败，请确认目标家庭主机在线","warning",5e3);return}const n=await s.json();if(n!=null&&n.switched&&(n!=null&&n.ticket)&&(n!=null&&n.exchange_url)){const r=new URL(String(n.exchange_url));if(r.protocol==="https:"){const o=document.createElement("form");o.method="POST",o.action=r.href,o.target="_self";const a=document.createElement("input");a.type="hidden",a.name="ticket",a.value=String(n.ticket);const l=document.createElement("input");l.type="hidden",l.name="entry",l.value="mobile",o.append(a,l),document.body.append(o),o.submit();return}}await this._loadCloudHouseholds(),this.householdSheetOpen=!1,i&&(this.rFeed={txt:`✓ 已将「${this.currentHouseholdName}」设为默认家庭，下次打开手机端将直接进入。`,undone:!1,muted:!1})}catch{this._showActionNotice("网络繁忙，暂时无法切换默认家庭","warning",5e3)}finally{this.switchingHousehold=!1}}_networkBadge(){const t=this._isCloudSupportTunnelHost();return this.connectionState==="connected"?{tone:"ok",label:t?"云端中继 · 已连接":"网关在线"}:this.connectionState==="auth_required"?{tone:"bad",label:t?"云端会话已失效":"需重新配对"}:this.connectionState==="connecting"||this.connectionState==="reconnecting"?{tone:"warn",label:t?"云端重连主机中…":"网关连接中…"}:{tone:"bad",label:t?"云端会话待重连":"网关未连接"}}_resolveGatewayBase(){return L.getGatewayUrl()||""}_applyPairedToken(t,e){typeof localStorage>"u"||!t||(localStorage.setItem("screen_token",t),e&&!this.gatewayUrlInput.trim()&&(this.gatewayUrlInput=e),this.expressWatch.stop(),this.pairingExpressStatus="ready",this.pairingHint="✓ 中控屏配对成功，正在同步全屋房间与设备…",this.connectionState="connecting",L.refreshManagedDevices().catch(()=>{}),this._fetchLiveGatewayData(),this._showActionNotice("中控屏已成功配对并连接 SmartAgent 网关","success",4e3))}_handleRevokedOrMissingAuth(){typeof localStorage<"u"&&localStorage.removeItem("screen_token"),this.connectionState="auth_required",this.pairingHint="当前中控屏尚未配对（或旧凭证已吊销），请在 SA 管理端点击「开启临时配对会话」，本屏将自动完成连接。",this._ensurePairingWatchIfNeeded()}_ensurePairingWatchIfNeeded(){if(typeof window>"u"||this._isCloudSupportTunnelHost())return;if(typeof localStorage<"u"&&localStorage.getItem("screen_token")||""){this.expressWatch.stop();return}this.connectionState="auth_required",this.pairingExpressStatus="watching",this.expressWatch.start({isActive:()=>this.isConnected&&!localStorage.getItem("screen_token"),getGatewayBase:()=>this._resolveGatewayBase(),onStatus:e=>{this.pairingHint=e},onAuthorized:e=>{const i=String(e.screen_token||(typeof e.token=="string"?e.token:"")).trim();i&&this._applyPairedToken(i,e.url)}})}async _claimPairingWindowOnce(){if(!this.pairingBusy){this.pairingBusy=!0;try{this.gatewayUrlInput.trim()?L.setGatewayUrl(this.gatewayUrlInput.trim()):L.setGatewayUrl("");const t=this._resolveGatewayBase(),e=await fetch(`${t}/api/v1/device/pair/start`,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({device_name:"Web 中控屏",device_type:"web_control_screen"}),signal:AbortSignal.timeout(5e3)}),i=await e.json().catch(()=>null),s=typeof(i==null?void 0:i.screen_token)=="string"?i.screen_token.trim():"";if(e.ok&&s){this._applyPairedToken(s,i==null?void 0:i.url);return}if(e.status===409){this.pairingHint="网关配对窗口尚未开启：请先在 SA 管理端（系统设置 → 家庭屏授权会话）点击「开启临时配对会话」，本屏会自动连接。",this._ensurePairingWatchIfNeeded(),L.refreshManagedDevices().catch(()=>{}),this._fetchLiveGatewayData();return}this.pairingHint=`配对请求返回异常（HTTP ${e.status}），请检查网关地址是否为 http://<主机IP>:8234`}catch{this.pairingHint="无法连接网关配对接口，请确认局域网连通且端口为 8234（非 HA 8123）"}finally{this.pairingBusy=!1}}}_handleGatewayAuthFailure(t){const e=this._isCloudSupportTunnelHost();t===401&&!e?this._handleRevokedOrMissingAuth():this.connectionState="auth_required",this._showActionNotice(t===403?"当前中控屏会话缺少读取权限，请检查授权或重新配对":"中控屏配对凭证已失效，请重新配对","error",8e3)}_buildLiveGatewayHeaders(){var s;const t=localStorage.getItem("screen_token")||"",e=this._isCloudSupportTunnelHost();if(!t&&!e&&((s=window.location)==null?void 0:s.port)!=="5173")return null;const i={Accept:"application/json"};return t&&!e&&(i.Authorization=`Bearer ${t}`),i}async _fetchLiveGatewayData(){if(typeof window>"u"||typeof fetch!="function")return;const t=this._buildLiveGatewayHeaders();if(!t){this._ensurePairingWatchIfNeeded();return}const e=++this._liveSyncGeneration;this._liveSyncAbortController&&this._liveSyncAbortController.abort();const i=new AbortController;this._liveSyncAbortController=i;const s=this._resolveGatewayBase(),n=i.signal;try{this.lastLiveSyncAt=Date.now();const r=await Promise.allSettled([fetch(`${s}/api/v1/rooms`,{headers:t,signal:n}),fetch(`${s}/api/v1/devices?scope=managed`,{headers:t,signal:n}),fetch(`${s}/api/v1/ai-scenes`,{headers:t,signal:n}),fetch(`${s}/api/v1/screen/status`,{headers:t,signal:n}),fetch(`${s}/api/v1/owner-questions`,{headers:t,signal:n})]);if(e!==this._liveSyncGeneration||n.aborted)return;const o=r.filter(R=>R.status==="fulfilled").map(R=>R.value.status);if(o.includes(401)){this._handleGatewayAuthFailure(401);return}if(o.includes(403)){this._handleGatewayAuthFailure(403);return}const[a,l,c,f,m]=r,g=async R=>R.status!=="fulfilled"||!R.value.ok?null:R.value.json().catch(()=>null),[v,d,p,x,w]=await Promise.all([g(a),g(l),g(c),g(f),g(m)]);if(e!==this._liveSyncGeneration||n.aborted)return;if(!v&&!d){this.connectionState="disconnected",this._showActionNotice("实时网关状态读取失败，请检查网络或配对状态","warning",5e3);return}const A=this._extractGatewayList(v,"rooms"),T=this._extractGatewayList(d,"devices"),I=p?this._extractGatewayList(p,"scenes"):null;this.connectionState="connected";const z=ys(A,T,I,x,w,this._initData.devs,this._initData.scenes,this._initData.questions);v&&(this.rRooms=z.rooms),d&&(this.rDevs=z.devs),p&&(this.rScenes=z.scenes),z.feedTxt&&(this.rFeed={txt:z.feedTxt,undone:!1,muted:!1}),w&&(this.rQuestions=z.questions);const O=T.filter(R=>String((R==null?void 0:R.entity_id)||(R==null?void 0:R.id)||"").startsWith("media_player.")).map(R=>({id:String(R.entity_id||R.id),name:String(R.friendly_name||R.name||R.entity_id||"HA 媒体播放器"),state:String(R.state||"idle")}));O.length>0&&(this.rMusic={...this.rMusic,haMediaEntities:O,selectedHaMediaId:this.rMusic.selectedHaMediaId||O[0].id})}catch(r){if(e!==this._liveSyncGeneration||n.aborted||(r==null?void 0:r.name)==="AbortError")return;this.connectionState="disconnected",this._showActionNotice("网关连接异常，无法同步实时设备状态","warning",5e3)}finally{this._liveSyncAbortController===i&&(this._liveSyncAbortController=null)}}_createActionRequestId(){return`screen_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,8)}`}_showActionNotice(t,e="info",i=5e3,s=void 0,n=void 0){this.actionNoticeTimer&&typeof window<"u"&&(window.clearTimeout(this.actionNoticeTimer),this.actionNoticeTimer=null),this.actionNotice={text:t,tone:e,request:s,receipt:n},i>0&&typeof window<"u"&&typeof window.setTimeout=="function"&&(this.actionNoticeTimer=window.setTimeout(()=>{this.actionNotice=null,this.actionNoticeTimer=null},i))}_executionFailureMessage(t){return fi(t)}_showExecutionFailure(t,e=void 0){const i=this._executionFailureMessage(t),s=i.startsWith("执行结果未知");this._showActionNotice(i,s?"warning":"error",8e3,s?e:void 0)}async _readGatewayJsonResponse(t){return pi(t,{onUnauthorized:()=>this._handleGatewayAuthFailure(401)})}async _postGatewayJson(t,e,i={}){const s=L.getGatewayUrl(),n=L.getAuthToken(),r=this._isCloudSupportTunnelHost(),o={"Content-Type":"application/json",...n&&!r?{Authorization:`Bearer ${n}`}:{},...i},a=await fetch(`${s}${t}`,{method:"POST",headers:o,body:JSON.stringify(e)});return this._readGatewayJsonResponse(a)}async _executeServiceThroughGateway(t,e=this._createActionRequestId()){var o;const i=(o=t==null?void 0:t.data)==null?void 0:o.entity_id,s=Array.isArray(i)?String(i[0]||""):String(i||"");if(!s||!(t!=null&&t.domain)||!(t!=null&&t.service))throw new Error("invalid_screen_service_call");const n=ci(s),r=di(t,e);return this._postGatewayJson(n,r,{"X-Request-Id":e})}_refreshDeviceStateAfterGatewayAction(){if(L.refreshManagedDevices(),this._fetchLiveGatewayData(),typeof window<"u"&&typeof window.setTimeout=="function"){const t=window.setTimeout(()=>{this.deviceRefreshTimers.delete(t),L.refreshManagedDevices(),this._fetchLiveGatewayData()},900);this.deviceRefreshTimers.add(t)}}_setDeviceReceiptByEntityId(t,e,i=0){if(!t||!Array.isArray(this.rDevs))return;let s=!1;for(const n of this.rDevs)(n.entityId===t||n.id===t)&&(n.receipt=e,s=!0);if(s&&(this.rDevs=[...this.rDevs],i>0&&typeof window<"u"&&typeof window.setTimeout=="function")){const n=window.setTimeout(()=>{this.deviceRefreshTimers.delete(n);let r=!1;for(const o of this.rDevs)(o.entityId===t||o.id===t)&&o.receipt===e&&(o.receipt=null,r=!0);r&&(this.rDevs=[...this.rDevs])},i);this.deviceRefreshTimers.add(n)}}_applyTerminalDeviceControlReceipt(t,e=void 0){const i=(e==null?void 0:e.entityId)||"";if(t.effectStatus==="verified_success"){this._setDeviceReceiptByEntityId(i,"ok",1600),this._showActionNotice("设备状态已回读确认","success",3200,e,t),this._refreshDeviceStateAfterGatewayAction();return}this._setDeviceReceiptByEntityId(i,"unknown"),this._showActionNotice("执行结果未知，请核对设备状态；不会自动重发请求","warning",8e3,e,t)}_riskLabel(t){const e=String(t||"").trim().toLowerCase();return e==="medium"?"中风险":e==="high"?"高风险":e==="critical"?"极高风险":e==="low"?"低风险":"需确认"}_deviceLabel(t){const e=this.rDevs.find(i=>i.entityId===t||i.id===t);return(e==null?void 0:e.name)||t}_actionDescription(t){const i=[{turn_on:"开启",turn_off:"关闭",open_cover:"打开窗帘",close_cover:"关闭窗帘",set_cover_position:"调节开合",set_temperature:"调节温度",set_hvac_mode:"切换模式",lock:"上锁",unlock:"解锁"}[String((t==null?void 0:t.service)||"").toLowerCase()]||(t==null?void 0:t.service)||"控制操作"],s=(t==null?void 0:t.data)||{};return typeof s.brightness_pct=="number"&&i.push(`亮度 ${s.brightness_pct}%`),typeof s.color_temp_kelvin=="number"&&i.push(`色温 ${s.color_temp_kelvin}K`),typeof s.temperature=="number"&&i.push(`温度 ${s.temperature}°C`),typeof s.position=="number"&&i.push(`开合 ${s.position}%`),typeof s.hvac_mode=="string"&&s.hvac_mode&&i.push(`模式 ${s.hvac_mode}`),i.join("，")}_dismissPendingDeviceControlConfirmation(){var e;if(this.isConfirmingDeviceControl)return;const t=((e=this.pendingDeviceControlConfirmation)==null?void 0:e.entityId)||"";this.pendingDeviceControlConfirmation=null,t&&this._setDeviceReceiptByEntityId(t,null)}async _postWithNotFoundFallback(t,e={}){let i=null;for(let s=0;s<t.length;s+=1)try{return await this._postGatewayJson(t[s].path,t[s].body,e)}catch(n){if(i=n,!(n instanceof K&&(n.status===404||n.status===405))||s===t.length-1)throw n}throw i??new Error("gateway_request_failed")}async _triggerGatewayScene(t,e="",i=""){const s=this._createActionRequestId();try{const n=gi(t,s);await this._postWithNotFoundFallback(n,{"X-Request-Id":s}),this._showActionNotice("场景请求已提交，等待设备状态回流确认","info",4e3),e&&(this.rFeed={txt:i?`已下发场景「${e}」：${i}`:`已下发场景「${e}」`,undone:!1,muted:!1}),this._refreshDeviceStateAfterGatewayAction()}catch(n){console.warn("[SmartRedesignShell] _triggerGatewayScene failed",n),this._showExecutionFailure(n)}}async _toggleRoomLightsViaGateway(t){var o;const e=this.rDevs.filter(a=>a.room===t&&a.type==="light"&&!a.offline),i=e.map(a=>String(a.entityId||"").trim()).filter(Boolean);if(this.connectionState!=="connected"||i.length===0){this._showActionNotice("网关未连接或当前房间无受控灯具，未发送批量开关请求","warning",4500);return}const s=!e.some(a=>a.on),n=s?"turn_on":"turn_off",r=this._createActionRequestId();e.forEach(a=>{a.receipt="sending"}),this.rDevs=[...this.rDevs];try{const a=await this._postGatewayJson("/api/v1/devices/batch-control",{request_id:r,entity_ids:i,service:n,params:{}},{"X-Request-Id":r}),l=_i(e,s,a);this.rDevs=[...this.rDevs];const c=((o=this.rRooms.find(f=>f.id===t))==null?void 0:o.name)||t;l.failed===0&&l.unverified===0?(this.rFeed={txt:`已${s?"开启":"关闭"}「${c}」全部受控照明（${l.succeeded} 盏）`,undone:!1,muted:!1},this._showActionNotice("房间灯光状态已同步确认","success",3200)):this._showActionNotice(`批量控灯部分待确认（成功 ${l.succeeded}，待核对 ${l.unverified+l.failed}）`,"warning",6e3),this._refreshDeviceStateAfterGatewayAction()}catch(a){console.warn("[SmartRedesignShell] _toggleRoomLightsViaGateway failed",a);const l=He(a)?null:"unknown";e.forEach(c=>{c.receipt=l}),this.rDevs=[...this.rDevs],this._showExecutionFailure(a)}}async _answerOwnerQuestionViaGateway(t){const e=this.rQuestions[this.qIdx]||null;if(e){if(this.connectionState!=="connected"||!String(e.id||"").trim()){this._showActionNotice("网关未连接或缺少问题标识，未能提交确认结果","warning",5e3);return}try{const i=bi(e,t);await this._postWithNotFoundFallback(i);const s=this.rQuestions.filter((n,r)=>r!==this.qIdx);this.rQuestions=s,this.qIdx=Math.min(this.qIdx,Math.max(0,s.length-1)),this.rFeed={txt:t==="yes"?e.eff||"已同意并提交至家庭网关。":"已记录您的反馈并同步至家庭网关。",undone:!1,muted:!1},this._showActionNotice("问题回答已提交至网关","success",3500),this._fetchLiveGatewayData()}catch(i){console.warn("[SmartRedesignShell] _answerOwnerQuestionViaGateway failed",i),this.rFeed={txt:`回答提交失败：${this._executionFailureMessage(i)}`,undone:!1,muted:!1},this._showExecutionFailure(i)}}}async _approveMobileSceneDraftViaGateway(t){const e=this.mobileSceneDrafts.find(s=>s.id===t);if(!e)return;if(this.connectionState!=="connected"){this._showActionNotice("网关未连接，无法向网关提交场景审批","warning",4500);return}const i=t.replace(/^(?:draft_|sc_)/,"");try{await this._postGatewayJson("/api/v1/ai-scenes/approve",{id:/^\d+$/.test(i)?Number(i):i}),this.mobileSceneDrafts=this.mobileSceneDrafts.map(s=>s.id===t?{...s,approved:!0}:s),this.rFeed={txt:`已通过网关审批场景「${e.name.replace(/^AI 草稿 · /,"")}」`,undone:!1,muted:!1},this._fetchLiveGatewayData()}catch(s){console.warn("[SmartRedesignShell] _approveMobileSceneDraftViaGateway failed",s),this._showExecutionFailure(s)}}async _resolveMobileInboxViaGateway(t,e){if(this.connectionState!=="connected"){this._showActionNotice("网关未连接，无法同步待办确认至网关","warning",4500);return}try{const i=e?"/api/v1/corrections/promote":"/api/v1/corrections/dismiss";await this._postGatewayJson(i,{id:t}),this.mobileInboxItems=this.mobileInboxItems.map(s=>s.id===t?{...s,resolved:!0}:s),this.rFeed={txt:e?"已通过网关确认启用待办建议。":"已在网关忽略归档该待办提醒。",undone:!1,muted:!1},this._fetchLiveGatewayData()}catch(i){console.warn("[SmartRedesignShell] _resolveMobileInboxViaGateway failed",i),this._showExecutionFailure(i)}}async _handleServiceCall(t){var o,a;const e=t.detail;if((e==null?void 0:e.domain)==="smart_agent"&&(e==null?void 0:e.service)==="trigger_ai_scene"){await this._triggerGatewayScene(String(((o=e.data)==null?void 0:o.scene_id)||""));return}const i=(a=e==null?void 0:e.data)==null?void 0:a.entity_id,s=Array.isArray(i)?String(i[0]||""):String(i||""),n=this._createActionRequestId(),r={requestId:n,entityId:s};try{const l=await this._executeServiceThroughGateway(e,n),c=Qe(l);if(c){this.pendingDeviceControlConfirmation={entityId:s,detail:e,requestId:n,challenge:c,responsePayload:l},this._setDeviceReceiptByEntityId(s,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,r);return}this.pendingDeviceControlConfirmation=null;const f=we(l,n);if(f){this._applyTerminalDeviceControlReceipt(f,r);return}this._setDeviceReceiptByEntityId(s,null),this._showActionNotice("执行请求已提交，等待设备状态回流确认","info",4e3,r),this._refreshDeviceStateAfterGatewayAction()}catch(l){if(l instanceof K){const f=we(l.payload,n);if(f){this.pendingDeviceControlConfirmation=null,this._applyTerminalDeviceControlReceipt(f,r);return}}const c=lt(l);if(c){this.pendingDeviceControlConfirmation={entityId:s,detail:e,requestId:n,challenge:c.challenge,responsePayload:c.responsePayload},this._setDeviceReceiptByEntityId(s,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,r);return}this._setDeviceReceiptByEntityId(s,He(l)?null:"unknown"),this._showExecutionFailure(l,r)}}async _confirmPendingDeviceControl(){const t=this.pendingDeviceControlConfirmation;if(!t||this.isConfirmingDeviceControl)return;this.isConfirmingDeviceControl=!0;const e={requestId:t.requestId,entityId:t.entityId};this._setDeviceReceiptByEntityId(t.entityId,"sending");try{const i=ui(t.challenge),s=await this._postGatewayJson(i.path,i.body,{"X-Request-Id":t.requestId});this.pendingDeviceControlConfirmation=null;const n=we(s,t.requestId,t.challenge.bindingDigest,t.challenge.claimId);if(n){this._applyTerminalDeviceControlReceipt(n,e);return}this._setDeviceReceiptByEntityId(t.entityId,null),this._showActionNotice("确认请求已提交，等待设备状态回流确认","info",4e3,e),this._refreshDeviceStateAfterGatewayAction()}catch(i){if(i instanceof K){const n=we(i.payload,t.requestId,t.challenge.bindingDigest,t.challenge.claimId);if(n){this.pendingDeviceControlConfirmation=null,this._applyTerminalDeviceControlReceipt(n,e);return}}const s=lt(i);if(s){this.pendingDeviceControlConfirmation={...t,challenge:s.challenge,responsePayload:s.responsePayload},this._setDeviceReceiptByEntityId(t.entityId,null),this._showActionNotice("高风险操作需主人确认后再执行","warning",8e3,e);return}this.pendingDeviceControlConfirmation=null,this._setDeviceReceiptByEntityId(t.entityId,He(i)?null:"unknown"),this._showExecutionFailure(i,e)}finally{this.isConfirmingDeviceControl=!1}}_formatTodayEnergyKwh(t){if(!Array.isArray(t)||t.length===0)return"暂无日统计";const e=t.reduce((i,s)=>i+(Number((s==null?void 0:s.kwh)??(s==null?void 0:s.value))||0),0);return e>0?`${e.toFixed(1)} kWh`:"暂无日统计"}_sendDevCommand(t,e,i={}){if(!(t.offline||t.type==="sensor")){if(t.receipt="sending",this.rDevs=[...this.rDevs],t.entityId&&this.connectionState==="connected"){const s={...t},n={...t};e(n),Object.assign(t,n,{receipt:"sending"}),this.rDevs=[...this.rDevs];const r=mi(s,n,i);this._handleServiceCall({detail:r});return}window.setTimeout(()=>{var n;const s=((n=this.rRooms.find(r=>r.id===t.room))==null?void 0:n.name)||t.room;e(t),t.receipt="ok",this._appendMobileActivityChain({title:`${t.name} 已${t.on?"开启/调节":"关闭"}`,room:s,trigger:`手动触控 (${this.isMobileLayout?"手机端 V5":"如影中控屏 V5"})`,condition:"房间在线 · 非冲突状态",decision:"即时下发控制并校验状态回流",action:`${t.type}.${t.on?"turn_on":"turn_off"}(${t.id}${t.type==="light"&&t.dimmable?`, bri=${t.bri??80}%`:""})`,receipt:"已回读确认 ✓ (34ms)",status:"ok",statusText:"已回读确认 ✓"}),window.setTimeout(()=>{t.receipt==="ok"&&(t.receipt=null,this.rDevs=[...this.rDevs])},1600),this.rDevs=[...this.rDevs]},340)}}_syncWebAudioEngine(t){if(typeof window>"u")return;const e=t.engineMode||"local_synth",i=t.linked&&t.playing,s=Math.max(.02,Math.min(1,(t.ducked?Math.min(t.masterVol,16):t.masterVol)/100*.35));if(!i||e!=="open_stream")this._streamAudioEl&&this._streamAudioEl.pause();else if(e==="open_stream"){const n=t.streamUrl||"https://ice2.somafm.com/lush-128-mp3";this._streamAudioEl?this._streamAudioEl.src!==n&&(this._streamAudioEl.src=n):this._streamAudioEl=new Audio(n),this._streamAudioEl.volume=Math.max(0,Math.min(1,(t.ducked?Math.min(t.masterVol,16):t.masterVol)/100)),this._streamAudioEl.play().catch(()=>{})}if(!i||e!=="local_synth"){this._audioChordTimer&&(window.clearInterval(this._audioChordTimer),this._audioChordTimer=null);return}try{const n=window.AudioContext||window.webkitAudioContext;if(!n||(this._audioCtx||(this._audioCtx=new n),this._audioCtx.state==="suspended"&&this._audioCtx.resume(),this._audioChordTimer))return;let r=0;const o=()=>{if(!this.rMusic.playing||!this.rMusic.linked||(this.rMusic.engineMode||"local_synth")!=="local_synth")return;const a=this._audioCtx;if(!a)return;const l={jazz:[[261.63,329.63,392,493.88],[293.66,349.23,440,523.25],[196,246.94,329.63,392]],morning:[[261.63,329.63,392],[349.23,440,523.25],[392,493.88,587.33]],focus:[[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]],sleep:[[130.81,196,246.94],[146.83,220,261.63]]},c=l[this.rMusic.playlistId]||l.jazz,f=c[r%c.length];r+=1;const m=a.currentTime;f.forEach((g,v)=>{const d=a.createOscillator(),p=a.createGain();d.type="sine",d.frequency.setValueAtTime(g,m),p.gain.setValueAtTime(1e-4,m),p.gain.exponentialRampToValueAtTime(s/(f.length+v*.4),m+.35),p.gain.exponentialRampToValueAtTime(1e-4,m+2.2),d.connect(p),p.connect(a.destination),d.start(m),d.stop(m+2.3)})};o(),this._audioChordTimer=window.setInterval(o,2400)}catch{}}async _searchOnlineMusic(t,e=!0){const i=(t||"").trim();if(i){this.rMusic={...this.rMusic,searchQuery:i,searching:!0,searchStatus:`正在直连检索「${i}」在线曲目（无需如影云中转）…`};try{const s=encodeURIComponent(i);let n=[];for(const c of["HK","TW","SG","US"]){const f=await fetch(`https://itunes.apple.com/search?term=${s}&media=music&entity=song&limit=8&country=${c}&lang=zh_cn`);if(f.ok){const m=await f.json();if(Array.isArray(m==null?void 0:m.results)&&m.results.length>0&&(n=m.results.filter(g=>g==null?void 0:g.previewUrl),n.length>0))break}}if(n.length===0){this.rMusic={...this.rMusic,searching:!1,searchStatus:`未检索到「${i}」的直连音频流，已为您开启本机环境音源`};return}const r=n.slice(0,8).map(c=>({t:String(c.trackName||c.collectionName||i),a:`${c.artistName||"在线曲库"}${c.collectionName?` · ${c.collectionName}`:""}`,dur:Math.max(15,Math.min(300,Math.round((Number(c.trackTimeMillis)||3e4)/1e3))),streamUrl:String(c.previewUrl),albumArtUrl:String(c.artworkUrl100||"")})),o={id:"online_search",name:`在线直连 · ${i}`,desc:`直连曲库搜索结果（共 ${r.length} 首 · 无需厂家中转）`,color:"linear-gradient(135deg,#00C48C,#38D5F5)",tag:"DIRECT MUSIC",tracks:r},a=this.rMusic.playlists.filter(c=>c.id!=="online_search"),l={...this.rMusic,searching:!1,searchStatus:`已找到 ${r.length} 首「${i}」直连曲目 · 正在播放《${r[0].t}》`,playlists:[o,...a],playlistId:"online_search",trackIdx:0,pos:0,dur:r[0].dur,engineMode:"open_stream",streamUrl:r[0].streamUrl,source:`直连在线曲库 · ${i}`,playing:e?!0:this.rMusic.playing};this.rMusic=l,this._syncWebAudioEngine(l)}catch{this.rMusic={...this.rMusic,searching:!1,searchStatus:"在线曲库检索暂时受限，可直接使用中控屏本机内置合成器"}}}}_tryMatchMusicVoiceCommand(t){const e=t.replace(/^[，。！？,.!?\s]+|[，。！？,.!?\s]+$/g,"").replace(/^(小智小智|你好小智|小智|帮我|请帮我|麻烦帮我|请)+/g,"").trim();if(!e)return null;if(/^(暂停音乐|停止音乐|关掉音乐|关闭音乐|暂停播放|停止播放|音乐暂停|别唱了)$/.test(e))return this._sendMusicCommand(s=>{s.playing=!1}),"已暂停中控屏音乐";if(/^(下一首|切歌|换一首歌|换首歌|下一曲)$/.test(e))return this._sendMusicCommand(s=>{const n=s.playlists.find(o=>o.id===s.playlistId)||s.playlists[0];s.trackIdx=(s.trackIdx+1)%n.tracks.length,s.pos=0;const r=n.tracks[s.trackIdx];s.dur=r.dur,r.streamUrl&&(s.engineMode="open_stream",s.streamUrl=r.streamUrl),s.playing=!0}),"已切换到下一首音乐";if(/^(上一首|上一曲)$/.test(e))return this._sendMusicCommand(s=>{const n=s.playlists.find(o=>o.id===s.playlistId)||s.playlists[0];s.trackIdx=(s.trackIdx-1+n.tracks.length)%n.tracks.length,s.pos=0;const r=n.tracks[s.trackIdx];s.dur=r.dur,r.streamUrl&&(s.engineMode="open_stream",s.streamUrl=r.streamUrl),s.playing=!0}),"已切换到上一首音乐";if(/^(播放音乐|打开音乐|放点音乐|放首歌|来点音乐|继续播放|恢复播放|开始播放音乐)$/.test(e))return this.activeRoomId="music",this._sendMusicCommand(s=>{s.linked=!0,s.playing=!0}),"已为您开启中控屏音乐播放";const i=e.match(/^(?:播放|放一首|放首|来一首|来首|听一下|我想听|搜索并播放|点播)(.+)$/);if(i){const s=i[1].replace(/(的歌|的音乐|歌曲|音乐)$/g,"").replace(/的/g," ").trim();if(s&&!/(灯|空调|窗帘|电视|插座|新风|场景|模式)/.test(s))return this.activeRoomId="music",this._searchOnlineMusic(s,!0),`正在为您搜索并播放「${s}」`}return null}_sendMusicCommand(t){const e=this.rMusic.playing,i=this.rMusic.trackIdx,s=this.rMusic.masterVol;this.rMusic={...this.rMusic,receipt:"sending"},window.setTimeout(()=>{const n={...this.rMusic};if(t(n),n.receipt="ok",this.rMusic=n,this._syncWebAudioEngine(n),n.engineMode==="ha_media"&&n.selectedHaMediaId&&this.connectionState==="connected"){const r=n.selectedHaMediaId;n.playing!==e?this._handleServiceCall({detail:{domain:"media_player",service:n.playing?"media_play":"media_pause",data:{entity_id:r}}}):n.trackIdx!==i?this._handleServiceCall({detail:{domain:"media_player",service:"media_next_track",data:{entity_id:r}}}):n.masterVol!==s&&this._handleServiceCall({detail:{domain:"media_player",service:"volume_set",data:{entity_id:r,volume_level:n.masterVol/100}}})}window.setTimeout(()=>{this.rMusic.receipt==="ok"&&(this.rMusic={...this.rMusic,receipt:null})},1400)},260)}_toggleDev(t){const e=this.rDevs.find(i=>i.id===t);if(!(!e||e.offline||e.type==="sensor")){if(e.type==="lock"){this.sheetDevId=e.id;return}this._sendDevCommand(e,i=>{i.on=!i.on,i.type==="curtain"&&(i.pos=i.on?100:0)})}}_runScene(t){const e=t.id;if(e==="home")this.rDevs.forEach(i=>{i.room==="living"&&i.type==="light"&&(i.on=!0,i.bri=75),i.id==="l_ac"&&(i.on=!0,i.temp=25),i.id==="l_cur"&&(i.on=!0,i.pos=80)}),this.rFeed={txt:"已执行「回家」：客厅主灯与灯带开启，空调 25°，纱帘打开 80%。",undone:!1,muted:!1};else if(e==="away"||e==="alloff")this.rDevs.forEach(i=>{(i.type==="light"||e==="away"&&(i.type==="ac"||i.type==="tv"))&&(i.on=!1)}),this.rMusic.linked&&(this.rMusic={...this.rMusic,playing:!1}),this.rFeed={txt:e==="alloff"?"已确认执行「全屋关灯」，所有照明与背景音乐已停止。":"已执行「离家」：全屋灯光、空调与背景音乐已关闭，门锁已上锁。",undone:!1,muted:!1};else if(e==="movie"){if(this.rDevs.forEach(i=>{(i.id==="l_main"||i.id==="l_spot")&&(i.on=!1),i.id==="l_strip"&&(i.on=!0,i.bri=25),i.id==="l_cur"&&(i.on=!1,i.pos=0),i.id==="l_tv"&&(i.on=!0,i.sub="Apple TV · 播放中")}),this.rMusic.linked&&this.rMusic.playing){const i=this.rMusic.zones.map(s=>s.room==="living"?{...s,joined:!1}:s);this.rMusic={...this.rMusic,zones:i}}this.rFeed={txt:"已进入「观影模式」：客厅背景音乐已让位给电视，主灯关闭、灯带 25%。",undone:!1,muted:!1}}else if(e==="sleep"){if(this.rDevs.forEach(i=>{i.type==="light"&&(i.on=i.id==="m_bed"),i.id==="m_bed"&&(i.bri=15),i.id==="m_cur"&&(i.on=!1,i.pos=0),i.id==="m_ac"&&(i.on=!0,i.temp=24,i.mode="睡眠")}),this.rMusic.linked){const i=this.rMusic.zones.map(s=>({...s,joined:s.room==="master",vol:s.room==="master"?18:s.vol}));this.rMusic={...this.rMusic,playlistId:"sleep",trackIdx:0,pos:0,dur:600,playing:!0,sleepMin:30,masterVol:20,zones:i}}this.rFeed={txt:"已进入「睡眠」：主卧切换为助眠雨声（18% 音量，30 分钟后自动停止）。",undone:!1,muted:!1}}else if(e==="night"){const i=this.rDevs.find(s=>s.id==="m_bed");i&&(i.on=!0,i.bri=12),this.rFeed={txt:"已开启「起夜微光」：床头壁灯 12% 暖光。",undone:!1,muted:!1}}else if((e==="r_bright"||e==="r_cozy"||e==="r_off")&&(this.rDevs.filter(i=>i.room===this.activeRoomId).forEach(i=>{e==="r_off"&&i.type!=="lock"&&(i.on=!1),e==="r_bright"&&i.type==="light"&&(i.on=!0,i.bri=85,i.ct=4e3),e==="r_cozy"&&i.type==="light"&&(i.on=!0,i.bri=35,i.ct=2700)}),e==="r_off"&&this.rMusic.linked)){const i=this.rMusic.zones.map(s=>s.room===this.activeRoomId?{...s,joined:!1}:s);this.rMusic={...this.rMusic,zones:i}}t.gatewaySceneId&&this.connectionState==="connected"&&this._triggerGatewayScene(String(t.gatewaySceneId),t.name,t.desc),this.rDevs=[...this.rDevs]}_startHoldConfirm(t,e,i){i.preventDefault();const s=performance.now(),n=900;let r=0;const o=l=>{const c=Math.min(1,(l-s)/n);this.holdProgressMap={...this.holdProgressMap,[t]:Math.round(c*100)},c>=1?(this.holdProgressMap={...this.holdProgressMap,[t]:0},a(),e()):r=requestAnimationFrame(o)},a=()=>{cancelAnimationFrame(r),this.holdProgressMap={...this.holdProgressMap,[t]:0},window.removeEventListener("pointerup",a),window.removeEventListener("pointercancel",a)};window.addEventListener("pointerup",a),window.addEventListener("pointercancel",a),r=requestAnimationFrame(o)}_handleSpeakerTileGesture(t,e){const i=this.rMusic.zones.find(m=>m.room===t);if(!i||!i.online)return;const n=e.currentTarget.getBoundingClientRect(),r=e.clientX;let o=!1,a=!1;const l=window.setTimeout(()=>{o||(a=!0,this.activeRoomId="music")},420),c=m=>{if(Math.abs(m.clientX-r)>8){o=!0,clearTimeout(l);const g=Math.max(5,Math.min(100,Math.round((m.clientX-n.left)/n.width*100)));i.joined=!0,i.vol=g,this.rMusic={...this.rMusic,playing:!0,zones:[...this.rMusic.zones]}}},f=()=>{clearTimeout(l),window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",f),!a&&(o?this._sendMusicCommand(()=>{}):this._sendMusicCommand(m=>{const g=m.zones.find(v=>v.room===t);g&&(g.joined?g.joined=!1:(g.joined=!0,m.playing=!0))}))};window.addEventListener("pointermove",c),window.addEventListener("pointerup",f)}_initVoiceAndWakeEngines(){typeof window>"u"||(this.voicePipeline||(this.voicePipeline=new ps({gatewayBaseUrl:this.gatewayUrlInput||window.location.origin,screenToken:localStorage.getItem("screen_token")||""},{onStageChange:(t,e)=>{this.voiceStage=t,t==="starting"||t==="stt"?this.voiceStageIdx=0:t==="intent"?this.voiceStageIdx=1:t==="tts"||t==="playing"?this.voiceStageIdx=3:t==="error"&&(this.voiceStageIdx=2,e&&(this.voiceReply=e))},onSttResult:t=>{if(t){this.voiceTranscript=`“${t}”`,this.voiceStageIdx=1;const e=this._tryMatchMusicVoiceCommand(t);e&&(this.voiceReply=e,this.voiceReplyText=e)}},onReply:t=>{t&&(this.voiceReply=t,this.voiceReplyText=t,this.voiceStageIdx=3,this.rFeed={txt:`🎙 语音助手：${t}`,undone:!1,muted:!1},this._fetchLiveGatewayData())},onError:t=>{this.voiceModalOpen&&(this.voiceTranscript="语音识别失败",this.voiceReply=t||"语音处理出错（未执行任何控制动作）")}})),this._syncWebWakeWordRecognizer())}_syncWebWakeWordRecognizer(){if(typeof window>"u")return;const t=window.SpeechRecognition||window.webkitSpeechRecognition;if(t){if(!this.wakeEnabled){if(this._webSpeechWakeRecognizer){try{this._webSpeechWakeRecognizer.onend=null,this._webSpeechWakeRecognizer.stop()}catch{}this._webSpeechWakeRecognizer=null}return}if(!this._webSpeechWakeRecognizer)try{const e=new t;e.lang="zh-CN",e.continuous=!0,e.interimResults=!0,e.onresult=i=>{var s;if(!(this.voiceModalOpen||!this.wakeEnabled))for(let n=i.resultIndex;n<i.results.length;n++){const r=String(((s=i.results[n][0])==null?void 0:s.transcript)||"").trim(),o=!!i.results[n].isFinal;if(r){if(/小智|小志|小致|小知/.test(r)){this._openVoiceOverlay();return}if(o&&/帮我|请帮我|麻烦帮我/.test(r)){this._executeWebWakeFreeCommand(r);return}}}},e.onend=()=>{this.wakeEnabled&&!this.voiceModalOpen&&this._webSpeechWakeRecognizer===e&&window.setTimeout(()=>{try{e.start()}catch{}},400)},e.start(),this._webSpeechWakeRecognizer=e}catch{}}}_executeWebWakeFreeCommand(t){const e=t.replace(/\s+/g,""),i=this._tryMatchMusicVoiceCommand(e);if(i){this.rFeed={txt:`✓ 免唤醒音乐指令「${e}」：${i}`,undone:!1,muted:!1};return}const s=/关闭|关掉|关上|关/.test(e),n=/打开|开启|开/.test(e);if(!s&&!n)return;const r=this.rDevs.find(o=>{var l;if(o.type==="sensor"||o.offline)return!1;const a=((l=this.rRooms.find(c=>c.id===o.room))==null?void 0:l.name)||"";return e.includes(o.name)||a&&e.includes(a)&&e.includes("灯")&&o.type==="light"});if(r){const o=n&&!s;this._sendDevCommand(r,a=>{a.on=o}),this.rFeed={txt:`✓ 免唤醒快捷指令「${e}」：已${o?"打开":"关闭"}${r.name}`,undone:!1,muted:!1}}else this.rFeed={txt:`🎙 收到免唤醒指令「${e}」，未匹配到唯一受控设备`,undone:!1,muted:!1}}_computeLiveEnvMetrics(){const t=this.rRooms.map(n=>n.temp).filter(n=>typeof n=="number"&&Number.isFinite(n)),e=this.rRooms.map(n=>n.hum).filter(n=>typeof n=="number"&&Number.isFinite(n)),i=this.rDevs.find(n=>n.type==="lock"),s=i?i.offline?"门锁离线":i.sub||"状态未知":"未接入安防传感器";return{indoorTemp:t.length>0?`${(t.reduce((n,r)=>n+r,0)/t.length).toFixed(1)}°`:"--",indoorHum:e.length>0?`${Math.round(e.reduce((n,r)=>n+r,0)/e.length)}%`:"--",securitySummary:s}}_renderEnvironmentInsights(){var i,s;const t=this.energyStats,e=((i=this.aiState)==null?void 0:i.frigateEvents)||[];return h`
      <div
        style="display:grid;grid-template-columns:1fr 1fr;gap:14px"
      >
        <div
          class="settings-section"
          aria-live="polite"
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid var(--line)"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h4 style="margin:0;font-size:14px;font-weight:700;color:var(--text)">
              今日能耗统计 · ${this._formatTodayEnergyKwh(this.energyStats)}
            </h4>
            <span class="pill" style="height:24px;font-size:11px">网关实时回传</span>
          </div>
          <energy-chart .stats="${t}"></energy-chart>
        </div>
        <div
          class="settings-section"
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid var(--line)"
        >
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h4 style="margin:0;font-size:14px;font-weight:700;color:var(--text)">关键视觉事件</h4>
            <span class="pill" style="height:24px;font-size:11px">Frigate 边缘视觉</span>
          </div>
          <frigate-events-panel .events="${e}"></frigate-events-panel>
          ${e.length>0&&((s=e[0])!=null&&s.thumbnail)?h`<img src="${e[0].thumbnail}" alt="关键事件截图" style="max-width:100%;border-radius:12px" />`:$}
        </div>
      </div>
    `}_renderGatewaySettingsBlock(){const t=L;return h`
      <div class="tabs" style="width:100%;justify-content:flex-start;margin-bottom:4px">
        ${[{id:"display",label:"☀ 系统与显示"},{id:"voice",label:"🎙 语音与免唤醒"},{id:"gateway",label:"🔗 中控屏配对"},{id:"diagnostics",label:"⚡ 能耗与视觉诊断"}].map(i=>h`
            <button
              class="tab ${this.settingsTab===i.id?"active":""}"
              style="flex:1;justify-content:center"
              @click=${()=>{this.settingsTab=i.id}}
            >
              ${i.label}
            </button>
          `)}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <!-- 系统与显示卡片 -->
        <div
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="display"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
        >
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:15px;font-weight:800">显示外观与屏幕背光</div>
              <div style="font-size:11px;color:var(--text2)">支持日/夜双主题切换与息屏待机时钟</div>
            </div>
            <span class="pill">${this.themeMode==="dark"?"深色玻璃":"浅色柔光"}</span>
          </div>

          <div
            class="hslider"
            style="height:46px;border-radius:14px"
            @pointerdown=${i=>{const n=i.currentTarget.getBoundingClientRect(),r=l=>{this.screenBriPct=Math.max(10,Math.min(100,Math.round((l.clientX-n.left)/n.width*100)))};r(i);const o=l=>r(l),a=()=>{window.removeEventListener("pointermove",o),window.removeEventListener("pointerup",a)};window.addEventListener("pointermove",o),window.addEventListener("pointerup",a)}}
          >
            <div class="hfill" style="width:${this.screenBriPct}%"></div>
            <div class="hlbl">
              <span>☀ 屏幕背光亮度（左右拖动）</span>
              <span>${this.screenBriPct}%</span>
            </div>
          </div>

          <div class="seg" style="grid-template-columns:1fr 1fr">
            <button
              class="${this.themeMode==="dark"?"on":""}"
              @click=${()=>{this.themeMode="dark",this.removeAttribute("data-theme"),delete document.documentElement.dataset.theme}}
            >
              夜间深邃玻璃
            </button>
            <button
              class="${this.themeMode==="light"?"on":""}"
              @click=${()=>{this.themeMode="light",this.setAttribute("data-theme","light"),document.documentElement.dataset.theme="light"}}
            >
              日间柔白面板
            </button>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="font-size:12px;color:var(--text2)">无操作进入息屏：${this.saverTimeoutMin} 分钟</span>
            <button
              class="chip-btn"
              style="height:32px;padding:0 12px"
              @click=${()=>{this.showSettingsDrawer=!1,this.isAmbientMode=!0}}
            >
              立即进入息屏时钟
            </button>
          </div>
        </div>

        <!-- 语音与免唤醒卡片 -->
        <div
          style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="voice"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
        >
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <div style="font-size:15px;font-weight:800">语音助手与免唤醒词</div>
              <div style="font-size:11px;color:var(--text2)">唤醒词「小智」· 播报音量与音乐自动避让</div>
            </div>
            <button
              class="tgl ${this.wakeEnabled?"on":""}"
              title="开关免唤醒监听"
              @click=${()=>{this.wakeEnabled=!this.wakeEnabled,this._syncWebWakeWordRecognizer()}}
            ></button>
          </div>

          <div
            class="hslider"
            style="height:46px;border-radius:14px"
            @pointerdown=${i=>{const n=i.currentTarget.getBoundingClientRect(),r=l=>{this.ttsVolPct=Math.max(0,Math.min(100,Math.round((l.clientX-n.left)/n.width*100)))};r(i);const o=l=>r(l),a=()=>{window.removeEventListener("pointermove",o),window.removeEventListener("pointerup",a)};window.addEventListener("pointermove",o),window.addEventListener("pointerup",a)}}
          >
            <div class="hfill" style="width:${this.ttsVolPct}%"></div>
            <div class="hlbl">
              <span>🔊 语音回复与播报音量</span>
              <span>${this.ttsVolPct}%</span>
            </div>
          </div>

          <div class="seg" style="grid-template-columns:repeat(3,1fr)">
            ${["low","mid","high"].map(i=>h`
                <button
                  class="${this.wakeSensitivity===i?"on":""}"
                  @click=${()=>{this.wakeSensitivity=i}}
                >
                  ${i==="low"?"灵敏度 · 低":i==="mid"?"灵敏度 · 标准":"灵敏度 · 高"}
                </button>
              `)}
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="font-size:12px;color:var(--text2)">
              ${this.musicDuckEnabled?"✓ 唤醒时自动压低背景音乐":"唤醒时不压低背景音乐"}
            </span>
            <button
              class="chip-btn"
              style="height:32px;padding:0 12px"
              @click=${()=>{this.showSettingsDrawer=!1,this._openVoiceOverlay()}}
            >
              测试语音交互
            </button>
          </div>
        </div>
      </div>

      <!-- 网关连接与中控屏配对卡片 -->
      <div
        class="settings-section"
        style="padding:18px;border-radius:20px;background:var(--surface);border:1px solid ${this.settingsTab==="gateway"?"var(--primary)":"var(--line)"};display:flex;flex-direction:column;gap:12px"
      >
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
          <div>
            <h4 style="margin:0;font-size:15px;font-weight:800;color:var(--text)">
              极简设置/诊断 · 家庭网关连接 · ${this.connectionState==="connected"?"已连接":"等待网关配对服务"}
            </h4>
            <div style="font-size:12px;color:var(--text2);margin-top:3px">
              已同步 ${this.rRooms.length} 个房间 · ${this.rDevs.length} 台设备 · ${this.rScenes.length} 个场景
            </div>
            ${this.pairingHint?h`<div style="font-size:12px;color:var(--amber);margin-top:4px">${this.pairingHint}</div>`:""}
          </div>
          <span
            class="pill"
            style="color:${this.connectionState==="connected"?"var(--ok)":"var(--amber)"};border-color:${this.connectionState==="connected"?"rgba(76,215,176,.35)":"rgba(255,181,71,.35)"}"
          >
            ● ${this.connectionState==="connected"?"网关在线 · 受限令牌有效":"等待网关配对授权"}
          </span>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <input
            class="settings-input"
            style="flex:1;min-width:220px;margin:0;height:40px;border-radius:12px;padding:0 14px;background:var(--surface2);border:1px solid var(--line);color:var(--text)"
            .value=${this.gatewayUrlInput}
            placeholder="同源留空即可，或填 http://192.168.x.x:8234"
            @input=${i=>{this.gatewayUrlInput=i.target.value}}
          />
          <button
            class="chip-btn pri"
            style="height:40px;padding:0 18px;border-radius:12px"
            ?disabled=${this.pairingBusy}
            @click=${()=>{this._claimPairingWindowOnce()}}
          >
            ${this.pairingBusy?"正在配对…":"保存并一键配对"}
          </button>
          <button
            class="chip-btn"
            style="height:40px;padding:0 18px;border-radius:12px"
            @click=${()=>{var i;(i=t==null?void 0:t.refreshDevicesNow)==null||i.call(t),this._fetchLiveGatewayData()}}
          >
            立即同步状态
          </button>
          <button
            class="chip-btn"
            style="height:40px;padding:0 14px;border-radius:12px"
            @click=${()=>{this._handleRevokedOrMissingAuth()}}
          >
            重置配对
          </button>
        </div>
      </div>
    `}render(){var v;const t=this.rDevs.filter(d=>d.type==="light"&&d.on).length,e=this.rRooms.filter(d=>d.occ).length,i=this.sheetDevId&&this.rDevs.find(d=>d.id===this.sheetDevId)||null,s=this.rQuestions[this.qIdx]||null,n=this._computeLiveEnvMetrics(),{tone:r,label:o}=this._networkBadge(),a={onSceneClick:d=>this._runScene(d),onSceneHoldPointerDown:(d,p)=>this._startHoldConfirm(d.id,()=>this._runScene(d),p),onJumpRoom:d=>{this.activeRoomId=d},onToggleRoomLights:d=>{this._toggleRoomLightsViaGateway(d)},onTilePointerDown:this._handleTilePointerDown,onOpenSheet:d=>{this.sheetDevId=d},onOpenMusic:()=>{this.activeRoomId="music"},onMusicAction:d=>{this._sendMusicCommand(p=>{const x=p.playlists.find(w=>w.id===p.playlistId)||p.playlists[0];d==="toggle"&&(p.playing=!p.playing),d==="next"&&(p.trackIdx=(p.trackIdx+1)%x.tracks.length,p.pos=0,p.dur=x.tracks[p.trackIdx].dur,p.playing=!0),d==="prev"&&(p.trackIdx=(p.trackIdx-1+x.tracks.length)%x.tracks.length,p.pos=0,p.dur=x.tracks[p.trackIdx].dur,p.playing=!0)})}},l=this.rRooms.find(d=>d.id===this.activeRoomId),c=()=>{this.themeMode=this.themeMode==="dark"?"light":"dark",this.themeMode==="light"?(this.setAttribute("data-theme","light"),document.documentElement.dataset.theme="light"):(this.removeAttribute("data-theme"),delete document.documentElement.dataset.theme)},f=()=>{const d=this.rDevs.find(p=>p.id==="l_strip");d&&(d.on=!1),this.rFeed={txt:"已撤销：沙发灯带已恢复关闭。",undone:!0,muted:this.rFeed.muted},this.rDevs=[...this.rDevs]},m=()=>{this.rFeed={txt:"已记录：22:00 后不再自动调亮客厅灯带（可在后台恢复）。",undone:this.rFeed.undone,muted:!0}},g=d=>{this._answerOwnerQuestionViaGateway(d)};return h`
      <div class="screen ${this.isMobileLayout?"mobile-mode":""}" id="screen">
        ${this.isMobileLayout?Qs({tab:this.mobileTab,stewardSub:this.mobileStewardSub,activityFilter:this.mobileActivityFilter,activeRoomId:this.activeRoomId==="music"?"all":this.activeRoomId,rooms:this.rRooms,devs:this.rDevs,scenes:this.rScenes,music:this.rMusic,greetingText:this.greetingText,netLabel:o,netTone:r,themeMode:this.themeMode,elderMode:this.mobileElderMode,feedTxt:this.rFeed.txt,feedUndone:this.rFeed.undone,feedMuted:this.rFeed.muted,curQ:s,qCounter:`${this.qIdx+1}/${this.rQuestions.length}`,holdProgressMap:this.holdProgressMap,roomRestMap:this.roomRestMap,activityChains:this.mobileActivityChains,inboxItems:this.mobileInboxItems,sceneDrafts:this.mobileSceneDrafts,scenePromptInput:this.mobileScenePromptInput,chatMessages:this.mobileChatMessages,chatInput:this.mobileChatInput,currentHouseholdName:this.currentHouseholdName,households:this.mobileHouseholds,householdSheetOpen:this.householdSheetOpen,switchingHousehold:this.switchingHousehold},{onSelectTab:d=>{this.mobileTab=d},onSelectStewardSub:d=>{this.mobileStewardSub=d},onSelectActivityFilter:d=>{this.mobileActivityFilter=d},onSelectRoom:d=>{this.activeRoomId=d},onToggleRoomLights:a.onToggleRoomLights,onToggleRoomRest:d=>this._toggleRoomRestMode(d),onSceneClick:a.onSceneClick,onSceneHoldPointerDown:a.onSceneHoldPointerDown,onTilePointerDown:a.onTilePointerDown,onOpenSheet:a.onOpenSheet,onUndoFeed:f,onMuteFeed:m,onAnswerQuestion:g,onResolveInbox:(d,p)=>{this._resolveMobileInboxViaGateway(d,p)},onScenePromptInput:d=>{this.mobileScenePromptInput=d},onCreateSceneDraft:d=>this._handleCreateMobileSceneDraft(d),onApproveSceneDraft:d=>{this._approveMobileSceneDraftViaGateway(d)},onDeleteSceneDraft:d=>{this.mobileSceneDrafts=this.mobileSceneDrafts.filter(p=>p.id!==d)},onChatInput:d=>{this.mobileChatInput=d},onSendChat:d=>this._handleSendMobileChat(d),onMusicAction:a.onMusicAction,onSelectPlaylist:d=>{this._sendMusicCommand(p=>{p.playlistId=d,p.trackIdx=0,p.pos=0,p.playing=!0})},onToggleMusicZone:d=>{this._sendMusicCommand(p=>{const x=p.zones.find(w=>w.room===d);x&&x.online&&(x.joined=!x.joined)})},onMasterVolChange:d=>{this.rMusic={...this.rMusic,masterVol:d}},onOpenVoice:this._openVoiceOverlay,onToggleTheme:c,onToggleElderMode:()=>{this.mobileElderMode=!this.mobileElderMode},onOpenSettings:()=>{this.showSettingsDrawer=!0},onSwitchToWallPanel:()=>{this._manualLayoutOverride="wall",this.isMobileLayout=!1},onOpenHouseholdSheet:()=>{this.householdSheetOpen=!0,this._loadCloudHouseholds()},onCloseHouseholdSheet:()=>{this.householdSheetOpen=!1},onSwitchHousehold:(d,p,x)=>{this._switchCloudHousehold(d,p,x)}}):h`
        ${Ts(this.activeRoomId,this.rRooms,this.rMusic,this.greetingText,o,r,{onSelectRoom:d=>{this.activeRoomId=d},onToggleMusicView:()=>{this.activeRoomId=this.activeRoomId==="music"?"all":"music"},onOpenSettings:()=>{this.showSettingsDrawer=!0},onToggleTheme:c,onOpenSaver:()=>{this.isAmbientMode=!0},onSwitchToMobile:()=>{this._manualLayoutOverride="mobile",this.isMobileLayout=!0}})}

        ${Es(this.clockText,this.dateText,"室外天气 --","",n.indoorTemp,n.indoorHum,"--",t,e,this.rFeed.txt,this.rFeed.undone,this.rFeed.muted,s,`${this.qIdx+1}/${this.rQuestions.length}`,f,m,g,this._openVoiceOverlay)}

        <main class="main" id="main">
          ${this.activeRoomId==="music"?Ss(this.rMusic,{onToggleLink:()=>{this.rMusic={...this.rMusic,linked:!this.rMusic.linked}},onSeekPointerDown:d=>{const x=d.currentTarget.getBoundingClientRect(),w=Math.max(0,Math.min(1,(d.clientX-x.left)/x.width));this._sendMusicCommand(A=>{A.pos=Math.round(w*A.dur)})},onControl:d=>{this._sendMusicCommand(p=>{const x=p.playlists.find(w=>w.id===p.playlistId)||p.playlists[0];if(d==="toggle"&&(p.playing=!p.playing),d==="shuffle"&&(p.shuffle=!p.shuffle),d==="timer"){const w=[0,15,30,60];p.sleepMin=w[(w.indexOf(p.sleepMin)+1)%w.length]}if(d==="next"){p.trackIdx=(p.trackIdx+1)%x.tracks.length,p.pos=0;const w=x.tracks[p.trackIdx];p.dur=w.dur,w.streamUrl&&(p.engineMode="open_stream",p.streamUrl=w.streamUrl),p.playing=!0}if(d==="prev"){p.trackIdx=(p.trackIdx-1+x.tracks.length)%x.tracks.length,p.pos=0;const w=x.tracks[p.trackIdx];p.dur=w.dur,w.streamUrl&&(p.engineMode="open_stream",p.streamUrl=w.streamUrl),p.playing=!0}})},onMasterVolPointerDown:d=>{const x=d.currentTarget.getBoundingClientRect(),w=I=>{const z=Math.max(0,Math.min(100,Math.round((I.clientX-x.left)/x.width*100)));this.rMusic={...this.rMusic,masterVol:z}};w(d);const A=I=>w(I),T=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",T),this._sendMusicCommand(()=>{})};window.addEventListener("pointermove",A),window.addEventListener("pointerup",T)},onSelectPlaylist:d=>{this._sendMusicCommand(p=>{p.playlistId=d,p.trackIdx=0,p.pos=0;const w=(p.playlists.find(A=>A.id===d)||p.playlists[0]).tracks[0];p.dur=w.dur,w.streamUrl?(p.engineMode="open_stream",p.streamUrl=w.streamUrl):p.engineMode==="open_stream"&&d!=="online_search"&&(p.engineMode="local_synth",p.source="中控屏本机扬声器 · 内置环境音源"),p.playing=!0})},onToggleZone:d=>{this._sendMusicCommand(p=>{const x=p.zones.find(w=>w.room===d);x&&x.online&&(x.joined=!x.joined)})},onZoneVolPointerDown:(d,p)=>{const w=p.currentTarget.getBoundingClientRect(),A=z=>{const O=Math.max(0,Math.min(100,Math.round((z.clientX-w.left)/w.width*100))),R=this.rMusic.zones.map(u=>u.room===d?{...u,vol:O}:u);this.rMusic={...this.rMusic,zones:R,masterVol:O}};A(p);const T=z=>A(z),I=()=>{window.removeEventListener("pointermove",T),window.removeEventListener("pointerup",I),this._sendMusicCommand(()=>{})};window.addEventListener("pointermove",T),window.addEventListener("pointerup",I)},onSelectEngineMode:d=>{this._sendMusicCommand(p=>{p.engineMode=d,p.source=d==="local_synth"?"中控屏本机扬声器 · 内置环境音源":d==="ha_media"?`Home Assistant 媒体播放器 · ${p.selectedHaMediaId||"Music Assistant"}`:"开源电台流直连 · Icecast / Navidrome"})},onSelectTrackIdx:d=>{this._sendMusicCommand(p=>{const x=p.playlists.find(A=>A.id===p.playlistId)||p.playlists[0];p.trackIdx=d%x.tracks.length,p.pos=0;const w=x.tracks[p.trackIdx];p.dur=w.dur,w.streamUrl&&(p.engineMode="open_stream",p.streamUrl=w.streamUrl),p.playing=!0})},onSelectHaMedia:d=>{this._sendMusicCommand(p=>{p.engineMode="ha_media",p.selectedHaMediaId=d,p.source=`Home Assistant 媒体播放器 · ${d}`})},onUpdateSearchQuery:d=>{this.rMusic={...this.rMusic,searchQuery:d}},onSearchOnlineMusic:d=>{this._searchOnlineMusic(d,!0)}}):this.activeRoomId==="all"||!l?As(this.rRooms,this.rDevs,this.rScenes,this.rMusic,this.holdProgressMap,a):Cs(l,this.rRooms,this.rDevs,this.rMusic,this.holdProgressMap,a)}
        </main>
        `}

        ${Ms(i,this.rRooms,this.lockHoldPct,{onClose:()=>{this.sheetDevId=null},onLightBriPointerDown:d=>{if(!i)return;const x=d.currentTarget.getBoundingClientRect(),w=I=>{const z=Math.max(5,Math.min(100,Math.round((1-(I.clientY-x.top)/x.height)*100)));i.on=!0,i.bri=z,this.rDevs=[...this.rDevs]};w(d);const A=I=>w(I),T=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",T),this._sendDevCommand(i,()=>{},{forceBri:!0})};window.addEventListener("pointermove",A),window.addEventListener("pointerup",T)},onLightCt:d=>{i&&this._sendDevCommand(i,p=>{p.ct=d,p.on=!0})},onLightPower:d=>{i&&this._sendDevCommand(i,p=>{p.on=d})},onAcStep:d=>{i&&this._sendDevCommand(i,p=>{p.on=!0,p.temp=Math.max(16,Math.min(30,(p.temp??25)+d))})},onAcPower:()=>{i&&this._sendDevCommand(i,d=>{d.on=!d.on})},onAcMode:d=>{i&&this._sendDevCommand(i,p=>{p.on=!0,p.mode=d})},onCurtainPosPointerDown:d=>{if(!i)return;const x=d.currentTarget.getBoundingClientRect(),w=I=>{const z=Math.max(0,Math.min(100,Math.round((I.clientX-x.left)/x.width*100)));i.pos=z,i.on=z>0,this.rDevs=[...this.rDevs]};w(d);const A=I=>w(I),T=()=>{window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",T),this._sendDevCommand(i,()=>{},{forcePos:!0})};window.addEventListener("pointermove",A),window.addEventListener("pointerup",T)},onCurtainQuickPos:d=>{i&&this._sendDevCommand(i,p=>{p.pos=d,p.on=d>0})},onLockHoldPointerDown:d=>{if(!i)return;d.preventDefault();const p=performance.now(),x=900;let w=0;const A=I=>{const z=Math.min(1,(I-p)/x);this.lockHoldPct=Math.round(z*100),z>=1?(this.lockHoldPct=0,T(),this._sendDevCommand(i,O=>{O.on=!O.on,O.sub=O.on?"已上锁 · 电量 86%":"已解锁 · 30 秒后自动上锁"})):w=requestAnimationFrame(A)},T=()=>{cancelAnimationFrame(w),this.lockHoldPct=0,window.removeEventListener("pointerup",T),window.removeEventListener("pointercancel",T)};window.addEventListener("pointerup",T),window.addEventListener("pointercancel",T),w=requestAnimationFrame(A)},onGenericToggle:()=>{i&&this._sendDevCommand(i,d=>{d.on=!d.on})},onRetryRead:()=>{if(i){if(i.entityId&&this.connectionState==="connected"){i.receipt=null,this.rDevs=[...this.rDevs],this._refreshDeviceStateAfterGatewayAction();return}this._sendDevCommand(i,()=>{})}}})}

        ${zs(this.showSettingsDrawer,this._renderGatewaySettingsBlock(),this._renderEnvironmentInsights(),()=>{this.showSettingsDrawer=!1})}

        ${Rs(this.voiceModalOpen,this._prevMusicPlaying,this.voiceTranscript,this.voiceStageIdx,this.voiceReply,this._closeVoiceOverlay)}

        ${Ds(this.isAmbientMode,this.clockText,this.dateText,this.rMusic,n.indoorTemp,t,this._dismissAmbientMode,n.indoorHum,e,n.securitySummary)}

        ${us(this.actionNotice)}
        ${ms(this.pendingDeviceControlConfirmation,this.isConfirmingDeviceControl,d=>this._riskLabel(d),d=>this._deviceLabel(d),d=>this._actionDescription(d),()=>this._dismissPendingDeviceControlConfirmation(),()=>this._confirmPendingDeviceControl())}
        ${fs((v=this.aiState)==null?void 0:v.criticalEvent,this.gatewayUrlInput||"",()=>{var d;return(d=L==null?void 0:L.dismissCriticalEvent)==null?void 0:d.call(L)})}
        ${vs(this.activeDetailDevice,()=>{this.activeDetailDevice=null})}
        ${hs(this.voiceReplyText)}
        ${Is(this.dueReminderAlert,this._acknowledgeDueReminderModal,this._snoozeDueReminderModal)}
      </div>
    `}};b.styles=[J,Ji].filter(Boolean);_([y()],b.prototype,"activeRoomId",2);_([y()],b.prototype,"themeMode",2);_([y()],b.prototype,"clockText",2);_([y()],b.prototype,"dateText",2);_([y()],b.prototype,"greetingText",2);_([y()],b.prototype,"rRooms",2);_([y()],b.prototype,"rDevs",2);_([y()],b.prototype,"rScenes",2);_([y()],b.prototype,"rMusic",2);_([y()],b.prototype,"rQuestions",2);_([y()],b.prototype,"qIdx",2);_([y()],b.prototype,"rFeed",2);_([y()],b.prototype,"sheetDevId",2);_([y()],b.prototype,"holdProgressMap",2);_([y()],b.prototype,"lockHoldPct",2);_([y()],b.prototype,"voiceModalOpen",2);_([y()],b.prototype,"voiceTranscript",2);_([y()],b.prototype,"voiceStageIdx",2);_([y()],b.prototype,"voiceReply",2);_([y()],b.prototype,"isAmbientMode",2);_([y()],b.prototype,"showSettingsDrawer",2);_([y()],b.prototype,"settingsTab",2);_([y()],b.prototype,"screenBriPct",2);_([y()],b.prototype,"saverTimeoutMin",2);_([y()],b.prototype,"ttsVolPct",2);_([y()],b.prototype,"wakeEnabled",2);_([y()],b.prototype,"wakeSensitivity",2);_([y()],b.prototype,"musicDuckEnabled",2);_([y()],b.prototype,"isMobileLayout",2);_([y()],b.prototype,"mobileTab",2);_([y()],b.prototype,"mobileStewardSub",2);_([y()],b.prototype,"mobileActivityFilter",2);_([y()],b.prototype,"mobileElderMode",2);_([y()],b.prototype,"roomRestMap",2);_([y()],b.prototype,"mobileActivityChains",2);_([y()],b.prototype,"mobileInboxItems",2);_([y()],b.prototype,"mobileSceneDrafts",2);_([y()],b.prototype,"mobileScenePromptInput",2);_([y()],b.prototype,"mobileChatMessages",2);_([y()],b.prototype,"mobileChatInput",2);_([y()],b.prototype,"currentHouseholdName",2);_([y()],b.prototype,"mobileHouseholds",2);_([y()],b.prototype,"householdSheetOpen",2);_([y()],b.prototype,"switchingHousehold",2);_([y()],b.prototype,"aiState",2);_([y()],b.prototype,"devices",2);_([y()],b.prototype,"energyStats",2);_([y()],b.prototype,"activeDetailDevice",2);_([y()],b.prototype,"gatewayUrlInput",2);_([y()],b.prototype,"pairingTokenInput",2);_([y()],b.prototype,"pairingBusy",2);_([y()],b.prototype,"pairingHint",2);_([y()],b.prototype,"pairingExpressStatus",2);_([y()],b.prototype,"pairingQrDataUrl",2);_([y()],b.prototype,"connectionState",2);_([y()],b.prototype,"feedStatus",2);_([y()],b.prototype,"voiceStage",2);_([y()],b.prototype,"voiceReplyText",2);_([y()],b.prototype,"wakewordEnabled",2);_([y()],b.prototype,"scenes",2);_([y()],b.prototype,"pendingDeviceControlConfirmation",2);_([y()],b.prototype,"isConfirmingDeviceControl",2);_([y()],b.prototype,"actionNotice",2);_([y()],b.prototype,"dueReminderAlert",2);b=_([Q("smart-redesign-shell")],b);
