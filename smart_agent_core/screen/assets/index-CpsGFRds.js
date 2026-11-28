class pt extends Error{constructor(t,e){const n=e&&typeof e=="object"&&!Array.isArray(e)?e:{};super(String(n.error||n.message||`Gateway request failed: ${t}`)),this.name="GatewayRequestError",this.status=t,this.payload=n}}function gn(i){return{screen_scope_forbidden:"当前屏幕会话缺少此操作权限，配对状态已保留",user_explicit_control_confirmation_session_mismatch:"本次确认不属于当前屏幕会话，请重新发起操作并确认；配对状态已保留",user_explicit_control_confirmation_credential_mismatch:"屏幕凭据已变化，本次确认已失效，请重新发起操作并确认；配对状态已保留"}[String(i||"")]||"网关拒绝本次操作，配对状态已保留"}function W(i,t){if(Array.isArray(i==null?void 0:i.actionDescriptors))return i.actionDescriptors.find(e=>e.available===!0&&e.ui_role===t)}function qe(i,t){if(Array.isArray(i==null?void 0:i.actionDescriptors))return i.actionDescriptors.find(e=>e.available===!0&&e.service===t)}function j(i,t,e,n={}){i.dispatchEvent(new CustomEvent("service-call",{bubbles:!0,composed:!0,detail:{domain:e.domain,service:e.service,data:{...n,entity_id:t.id}}}))}const mn="smartagent.user_explicit_control_confirmation.v0.1",vn="0.1",Ue=/^uecc_[0-9a-f]{32}$/,_n=/^[0-9a-f]{64}$/;function ut(i){return i&&typeof i=="object"&&!Array.isArray(i)?i:null}function bn(i){if(!i)return!1;const t=Date.parse(i);return Number.isFinite(t)}function yn(i){return`/api/v1/devices/control-confirmations/${encodeURIComponent(i)}/confirm`}function wn(i,t){const e=yn(t);return i===e}function ei(...i){for(const t of i){const e=String(t||"").trim();if(e)return e}return""}function At(i){const t=String(i||"").trim().toLowerCase();return _n.test(t)?t:null}function xn(i){return`/api/v1/devices/${encodeURIComponent(i)}/control`}function Sn(i,t){const e=ut(i.data)??{},n={};for(const[s,r]of Object.entries(e))s!=="entity_id"&&(n[s]=r);return{request_id:t,service:String(i.service||"").trim(),params:n}}function Ji(i){const t=ut(i);if(!t||t.error!=="confirmation_required")return null;const e=ut(t.confirmation);if(!e)return null;const n=String(e.confirm_path||"").trim(),s=String(e.claim_id||"").trim();if(!n||!s||!Ue.test(s)||!wn(n,s))return null;const r=String(e.schema_version||"").trim();if(r!==mn||e.required!==!0)return null;const a=At(e.binding_digest);if(!a)return null;const c=String(e.expires_at||"").trim();if(!bn(c))return null;const l=String(e.risk_level||"").trim().toLowerCase();return l?{schemaVersion:r,claimId:s,bindingDigest:a,confirmPath:n,expiresAt:c,riskLevel:l,required:!0}:null}function En(i,t,e,n){const s=ut(i),r=ut(s==null?void 0:s.manual_control_receipt),o=String((r==null?void 0:r.request_id)||"").trim();if(!s||!r||!t||o!==t||String(r.receipt_version||"").trim()!==vn||r.retry_allowed!==!1||r.execution_class!=="user_explicit_control"||r.active_ai_governed!==!1)return null;const a=String(r.transaction_id||"").trim(),c=String(r.claim_id||"").trim();if(!Ue.test(a)||c!==a)return null;const l=At(r.binding_digest),d=At(r.execution_pair_digest),u=At(r.receipt_digest);if(!l||!d||!u||d!==u)return null;const h=String(s.transaction_id||"").trim();if(h&&h!==a)return null;if(e!==void 0){const b=At(e);if(!b||b!==l)return null}if(n!==void 0){const b=String(n||"").trim();if(!Ue.test(b)||b!==h||b!==a||b!==c)return null}const f=String(r.effect_status||"").trim().toLowerCase(),m=String(r.workflow_status||"").trim().toLowerCase();let g="";if(f==="verified_success"&&m==="completed"?g="verified_success":(f==="effect_unknown"&&m==="reconciliation_required"||f==="pending"&&s.effect_status==="effect_unknown"&&s.workflow_status==="reconciliation_required"&&s.retryable===!1)&&(g="effect_unknown"),!g||g==="verified_success"&&h!==a)return null;const R=ut(s.state_confirmation);return{transactionId:a,claimId:c,bindingDigest:l,executionPairDigest:d,receiptDigest:u,requestId:o,effectStatus:g,reason:ei(r.reason,r.reason_code,s.reason,s.error,s.error_type,R==null?void 0:R.reason),stage:ei(r.stage,s.stage,m,s.workflow_status)}}async function An(i,t={}){var r;const e=await i.text();let n={},s=!e&&i.status!==204;if(e)try{n=JSON.parse(e)}catch{s=!0,n={raw:e}}if(!i.ok){if(i.status===401&&((r=t.onUnauthorized)==null||r.call(t),t.throwAuthRequiredError))throw new Error("AUTH_REQUIRED");const o=n&&typeof n=="object"&&!Array.isArray(n)?n:{};throw new pt(i.status,o)}if(t.requireJsonObjectOn2xx&&(s||n===null||typeof n!="object"||Array.isArray(n)))throw new Error("gateway_json_response_invalid");return n&&typeof n=="object"&&!Array.isArray(n)?n:{}}function Cn(i){if(!(i instanceof pt))return null;const t=Ji(i.payload);return t?{challenge:t,responsePayload:i.payload}:null}function $n(i){const t=String((i==null?void 0:i.confirmPath)||"").trim();if(!t)throw new Error("invalid_confirmation_path");return{path:t,body:{}}}function kn(i){var e;if(i instanceof pt)return Ji(i.payload)?"该操作需要主人确认后才会执行":i.status===401?"授权已失效，请重新配对后再执行（未执行设备动作）":i.status===403?gn((e=i.payload)==null?void 0:e.error):i.status===400||i.status===422?"请求参数无效，未发送动作":i.status===409||i.status===423?"该操作已被网关拒绝，请核对当前设备状态":"执行结果未知，请核对设备状态；不会自动重发请求";const t=i instanceof Error?i.message:String(i||"");return t.includes("invalid_screen_service_call")||t.includes("missing_entity_id")||t.includes("invalid_ai_scene_id")||t.includes("invalid_confirmation_path")?"执行请求缺少必要字段，未发送动作":t.includes("AUTH")||t.includes("PAIRING")||t.includes("401")?"授权已失效，请重新配对后再执行":"执行结果未知，请核对设备状态；不会自动重发请求"}function Ar(i){if(i instanceof pt)return[400,401,403,404,409,422,423].includes(i.status);const t=i instanceof Error?i.message:String(i||"");return t.includes("invalid_screen_service_call")||t.includes("missing_entity_id")||t.includes("invalid_ai_scene_id")||t.includes("invalid_confirmation_path")||t.includes("AUTH")||t.includes("PAIRING")}function ii(i){const t=String(i||"").trim().toLowerCase();return t==="制冷"||t==="cool"?"cool":t==="制热"||t==="heat"?"heat":t==="除湿"||t==="dry"?"dry":t==="送风"||t==="fan_only"?"fan_only":t==="睡眠"||t==="自动"||t==="auto"||t==="heat_cool"?"auto":"cool"}function Cr(i,t,e={}){const n=String(t.entityId||i.entityId||"").trim(),s=(n.split(".")[0]||t.type||"light").toLowerCase();if(s==="light"){if(!t.on)return{domain:s,service:"turn_off",data:{entity_id:n}};const r={entity_id:n},o=(t.bri!==i.bri||!!e.forceBri)&&typeof t.bri=="number",a=(t.ct!==i.ct||!!e.forceCt)&&typeof t.ct=="number";return o&&t.dimmable!==!1&&(r.brightness_pct=Math.max(0,Math.min(100,Math.round(t.bri)))),a&&t.supportsCt!==!1&&(r.color_temp_kelvin=Math.round(t.ct)),{domain:s,service:"turn_on",data:r}}if(s==="climate"){if(!t.on)return{domain:s,service:"turn_off",data:{entity_id:n}};const r=t.mode!==i.mode||!!e.forceMode,o=(t.temp!==i.temp||!!e.forceTemp)&&typeof t.temp=="number";return r?{domain:s,service:"set_hvac_mode",data:{entity_id:n,hvac_mode:ii(t.mode)}}:o?{domain:s,service:"set_temperature",data:{entity_id:n,temperature:t.temp}}:{domain:s,service:"set_hvac_mode",data:{entity_id:n,hvac_mode:ii(t.mode)}}}if(s==="cover"){const r=(t.pos!==i.pos||!!e.forcePos)&&typeof t.pos=="number",o=typeof t.pos=="number"?Math.max(0,Math.min(100,Math.round(t.pos))):t.on?100:0;return!t.on||o<=0?{domain:s,service:"close_cover",data:{entity_id:n}}:r&&o>0&&o<100?{domain:s,service:"set_cover_position",data:{entity_id:n,position:o}}:{domain:s,service:"open_cover",data:{entity_id:n}}}return s==="lock"?{domain:s,service:t.on?"lock":"unlock",data:{entity_id:n}}:s==="vacuum"?{domain:s,service:t.on?"start":"return_to_base",data:{entity_id:n}}:{domain:s,service:t.on?"turn_on":"turn_off",data:{entity_id:n}}}class Pn{constructor(){this.timer=null,this.visHandler=null}start(t){this.stop();let e=0,n=0;const s=o=>{this.timer!==null&&clearTimeout(this.timer),t.isActive()&&(this.timer=setTimeout(()=>{r()},o))},r=async()=>{if(this.timer=null,!t.isActive()||typeof document<"u"&&document.visibilityState==="hidden")return;e++;let o=2e3;try{const c=`${t.getGatewayBase().trim()}/api/v1/device/pair/start`;t.onStatus(`探测中 #${e}...`);const l=await fetch(c,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({device_name:"Web 中控屏",device_type:"web_control_screen"}),signal:AbortSignal.timeout(3e3)}),d=l.headers.get("content-type")||"";if(l.status===409){n=0,t.onStatus(`等待 SA 管理端开启配对窗口... (#${e})`),s(o);return}if(!l.ok||!d.includes("application/json"))throw new Error("gateway_probe_unavailable");const u=await l.json();n=0;const h=typeof(u==null?void 0:u.screen_token)=="string"&&u.screen_token.trim()?u.screen_token.trim():typeof(u==null?void 0:u.token)=="string"&&u.token.trim()?u.token.trim():"";if(h){t.onStatus("收到授权，正在连接..."),this.stop(),t.onAuthorized({...u,screen_token:h});return}t.onStatus(`等待极速配对... (#${e})`)}catch(a){n++,o=Math.min(15e3,2e3*Math.pow(2,Math.min(n-1,3))),console.warn(`[probe #${e}] 失败:`,a==null?void 0:a.message),t.onStatus(`等待网关配对服务... (#${e})`)}s(o)};typeof document<"u"&&(this.visHandler=()=>{document.visibilityState==="hidden"?this.timer!==null&&(clearTimeout(this.timer),this.timer=null):this.timer===null&&t.isActive()&&s(300)},document.addEventListener("visibilitychange",this.visHandler)),s(1500)}stop(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null),this.visHandler&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this.visHandler),this.visHandler=null)}}function Rn(i){const t={};for(const e of i||[]){const n=B(e==null?void 0:e.id),s=B(e==null?void 0:e.name);n&&n!=="all"&&s&&(t[n]=s)}return t}function Tn(i,t){const e=B(i==null?void 0:i.icon);if(e)return e;const n=B(t).split(":").pop()||"";return n==="all_off"?"light_off":n==="all_on"?"lightbulb":n==="bright"?"wb_sunny":n==="soft"?"brightness_5":n==="night"?"nightlight":n==="glow"?"bedtime":"auto_awesome"}function In(i){if(i.startsWith("system_fixed_lighting:home:"))return"all";const t=i.match(/^system_fixed_lighting:room:([^:]+):/);return t!=null&&t[1]?Bt(t[1]):""}function Dn(i,t,e){const n=In(t);if(n)return n;const s=B(i==null?void 0:i.room,i==null?void 0:i.area,i==null?void 0:i.space,i==null?void 0:i.room_id,i==null?void 0:i.space_id);return s?Bt(s):We(e)||"all"}const On=new Set(["1","true","yes","on"]),Mn=new Set(["local_space_model","local_space_model_to_ha_area_registry","ha_area_registry_bootstrap"]);function B(...i){for(const t of i){if(t==null)continue;const e=String(t).trim();if(e)return e}return""}function ht(i){return i===!0?!0:i===!1||i===null||i===void 0?!1:typeof i=="number"?i!==0:On.has(String(i).trim().toLowerCase())}function He(i){return B(i==null?void 0:i.entity_id,i==null?void 0:i.id)}function Nn(i){return!i||typeof i!="object"||!He(i)?!1:ht(i.managed)||ht(i.in_sa)||ht(i.in_smartagent)}function Bn(i){const t=[],e=new Set;for(const n of i||[]){if(!Nn(n))continue;const r=He(n).toLowerCase();e.has(r)||(t.push(n),e.add(r))}return t}function We(i){const e=String(i||"").trim().toLowerCase();if(!e)return"";const n=e.replace(/[\s_-]+/g,"");if(e==="all"||e.includes("全屋")||e.includes("全部")||e.includes("whole_home"))return"all";if(e.includes("厨房")||e.includes("kitchen"))return"kitchen";const s=e.includes("客厅")||e.includes("living"),r=e.includes("餐厅")||e.includes("dining");return s&&r?"living_dining":s?"living":r?"dining":e.includes("书房")||e.includes("study")?"study":e.includes("主卧")||e.includes("卧室")||e.includes("bedroom")||e.includes("master")||n.includes("zhuwo")||n.includes("woshi")||n.includes("primarybedroom")?"bedroom":e.includes("卫生间")||e.includes("卫浴")||e.includes("bathroom")?"bathroom":e.includes("阳台")||e.includes("balcony")?"balcony":e.includes("玄关")||e.includes("entry")?"entry":e.includes("走廊")||e.includes("hallway")||e.includes("corridor")?"hallway":""}function Bt(i){const t=String(i||"").trim(),e=t.toLowerCase();if(!e)return"";const n=We(t);return n||e.replace(/\s+/g,"_")}function Ki(...i){const t=i.map(e=>B(e)).filter(Boolean);for(const e of t){const n=We(e);if(n)return n}return Bt(t[0]||"")}function zn(i){const t=B(i==null?void 0:i.roomId),e=B(i==null?void 0:i.sourceId);if(e.startsWith("system_fixed_lighting:")){const n=e.split(":").pop()||"";return[t||"all","system_fixed_lighting",n].join("|")}return[t||"all",e||B(i==null?void 0:i.id,i==null?void 0:i.name)].join("|")}function Ln(i,t=""){const e=`${B(i==null?void 0:i.name)} ${B(i==null?void 0:i.sourceId)}`.toLowerCase(),n=t.trim().toLowerCase();let s=0;n&&e.includes(n)&&(s+=100);const r=e.replace(/[\s_-]+/g,"");return(e.includes("主卧")||r.includes("zhuwo")||e.includes("master"))&&(s+=10),s}function Fn(i,t={}){const e=new Map;return i.forEach((n,s)=>{const r=zn(n);if(!r)return;const o=B(n==null?void 0:n.roomId),a=Ln(n,t[o]||""),c=e.get(r);(!c||a>c.score)&&e.set(r,{scene:n,score:a,index:s})}),Array.from(e.values()).sort((n,s)=>n.index-s.index).map(n=>n.scene)}function qn(i){return!i||typeof i!="object"?!1:ht(i.managed)||ht(i.in_sa)||ht(i.in_smartagent)?!0:B(i.source).split("+").map(e=>e.trim()).some(e=>Mn.has(e))}function Un(i){const t=new Map;for(const e of i||[]){if(!qn(e))continue;const n=B(e.name,e.room,e.room_name,e.area,e.area_name,e.space,e.space_name,e.id),s=Ki(n,e.room,e.room_name,e.area,e.area_name,e.space,e.space_name,e.id,e.room_id,e.space_id,e.area_id);!s||s==="all"||t.set(s,{id:s,name:n||s})}return Array.from(t.values())}function je(i,t){if(Array.isArray(i))return i;for(const e of[t,"items","data","rows","result"]){const n=i==null?void 0:i[e];if(Array.isArray(n))return n}return[]}function ce(i){return{loading:"正在读取",ready:"已更新",empty:"暂无数据",disabled:"未启用",unavailable:"数据源不可用",stale:"读取失败，显示上次数据"}[i]}class dt{constructor(){this._devices=[],this._feeds={ai:"loading",energy:"loading",frigate:"loading",observedAt:""},this._refreshGeneration=0,this._aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],voiceStatus:"idle",voiceReply:"",lastStt:""},this._energyStats=[],this._frigateEvents=[],this._criticalFrigateEvent=null,this._rooms=[{id:"all",name:"全部"}],this._managedDevicesInfo=new Map,this._listeners=[],this._authorizationFailureListeners=[],this._backgroundPollTimer=null,this._backgroundPollPaused=!1,this._onVisibilityChange=()=>{typeof document>"u"||(document.visibilityState==="hidden"?this._stopBackgroundPollTimer():this._backgroundPollPaused||(this._startBackgroundPollTimer(),this._refreshManagedDevicesInBackground()))},typeof document<"u"&&document.addEventListener("visibilitychange",this._onVisibilityChange)}pauseBackgroundPolling(){this._backgroundPollPaused=!0,this._stopBackgroundPollTimer()}resumeBackgroundPolling(){this._backgroundPollPaused=!1,(typeof document>"u"||document.visibilityState!=="hidden")&&this._startBackgroundPollTimer()}_startBackgroundPollTimer(){this._backgroundPollTimer!==null||this._backgroundPollPaused||(this._backgroundPollTimer=setInterval(()=>{typeof document<"u"&&document.visibilityState==="hidden"||this._refreshManagedDevicesInBackground()},3e4))}_stopBackgroundPollTimer(){this._backgroundPollTimer!==null&&(clearInterval(this._backgroundPollTimer),this._backgroundPollTimer=null)}async refreshManagedDevices(){const t=++this._refreshGeneration,e=localStorage.getItem("screen_token");if(!e)return!1;try{const n="/api/v1/devices",[s,r,o]=await Promise.allSettled([this._fetchGatewayJson(`${n}?scope=managed`),this._fetchGatewayJson("/api/v1/rooms"),this._fetchGatewayJson("/api/v1/screen/status")]);if(t!==this._refreshGeneration||e!==localStorage.getItem("screen_token")||(this._requireReadAuthorization([s,r,o]),this._applyStatusResult(o),this._notifyListeners(),s.status==="rejected"&&console.warn("[StateManager] Failed to fetch managed devices",s.reason),r.status==="rejected"&&console.warn("[StateManager] Failed to fetch rooms",r.reason),s.status==="rejected"&&r.status==="rejected"))return!1;const a=s.status==="fulfilled"?je(s.value,"devices"):[],c=r.status==="fulfilled"?je(r.value,"rooms"):[],l=Bn(a);s.status==="fulfilled"&&(this._managedDevicesInfo=this._buildManagedDeviceInfo(l));const d=new Map(Un(c).map(f=>[f.id,f]));(s.status==="fulfilled"?l:Array.from(this._managedDevicesInfo.values())).forEach(f=>{const m=this._deviceRoom(f),g=this._deviceRoomId(f,m);m&&g&&d.set(g,{id:g,name:m})}),this._rooms=[{id:"all",name:"全部"},...Array.from(d.values())];let h=!1;return l.some(f=>this._gatewayRowHasRuntimeState(f))?h=this._processGatewayDeviceRows(l):s.status==="fulfilled"&&l.length===0&&(this._devices=[],h=!0),h&&this._notifyListeners(),!0}catch(n){if(this._isGatewayAuthorizationError(n))throw this._notifyAuthorizationRequired(),n;if(this._isGatewayScopeError(n))throw n;return console.warn("[StateManager] Failed to fetch managed devices",n),!1}}_requireReadAuthorization(t){if(t.some(e=>e.status==="rejected"&&this._isGatewayAuthorizationError(e.reason)))throw new Error("AUTH_REQUIRED");if(t.some(e=>e.status==="rejected"&&this._isGatewayScopeError(e.reason)))throw new Error("SCREEN_SCOPE_FORBIDDEN")}_applyStatusResult(t){if(t.status==="fulfilled")try{this._applyScreenStatus(t.value)}catch(e){console.warn("[StateManager] Invalid screen status response",e),this._markFeedsStale()}else this._markFeedsStale()}_markFeedsStale(){this._criticalFrigateEvent=null;const t=this._feeds.observedAt?"stale":"unavailable";this._feeds={...this._feeds,ai:t,energy:t,frigate:t}}_applyScreenStatus(t){const e=new Set(["ready","empty","disabled","unavailable"]);if((t==null?void 0:t.schema_version)!=="smartagent.screen_status.v1"||!["ai","energy","frigate"].every(n=>{var s;return e.has((s=t[n])==null?void 0:s.status)})||!Array.isArray(t.energy.data)||!Array.isArray(t.frigate.data)||!t.ai.data||typeof t.ai.data!="object")throw new Error("Invalid screen status");this._aiState={...t.ai.data},this._energyStats=[...t.energy.data],this._frigateEvents=[...t.frigate.data],this._criticalFrigateEvent=t.critical_frigate_event||null,this._feeds={ai:t.ai.status,energy:t.energy.status,frigate:t.frigate.status,observedAt:t.observed_at}}_isGatewayAuthorizationError(t){return t instanceof Error&&t.message==="AUTH_REQUIRED"}_isGatewayScopeError(t){return t instanceof Error&&t.message==="SCREEN_SCOPE_FORBIDDEN"}_notifyAuthorizationRequired(){for(const t of this._authorizationFailureListeners)t()}_refreshManagedDevicesInBackground(){this.refreshManagedDevices().catch(t=>{this._isGatewayAuthorizationError(t)||console.warn("[StateManager] Background device refresh failed",t)})}_gatewayHeaders(){const t=localStorage.getItem("screen_token")||"",e={Accept:"application/json"};return t&&(e.Authorization=`Bearer ${t}`),e}async _fetchGatewayJson(t){const e=await fetch(t,{headers:this._gatewayHeaders(),signal:AbortSignal.timeout(12e3)});if(!e.ok)throw e.status===401?new Error("AUTH_REQUIRED"):e.status===403?new Error("SCREEN_SCOPE_FORBIDDEN"):new Error(`Gateway request failed: ${t} ${e.status}`);return e.json()}_buildManagedDeviceInfo(t){const e=new Map;for(const n of t){const s=this._deviceEntityId(n);if(!s)continue;const r=this._deviceRoom(n);e.set(s.toLowerCase(),{name:this._deviceName(n,s),room:r,roomId:this._deviceRoomId(n,r),actionDescriptors:Array.isArray(n==null?void 0:n.action_descriptors)?n.action_descriptors.filter(o=>o&&typeof o=="object"):[]})}return e}_processGatewayDeviceRows(t){const e=[];for(const n of t){const s=this._deviceEntityId(n);if(!s)continue;const r=n!=null&&n.attributes&&typeof n.attributes=="object"?n.attributes:{},o=B(n==null?void 0:n.domain,s.split(".")[0],n==null?void 0:n.type),a=this._deviceRoom(n),c=this._deviceRoomId(n,a),l=B(n==null?void 0:n.state,r.state,"unknown");e.push({id:s,type:this._mapDomainToType(o),name:this._deviceName(n,s),room:a,roomId:c,state:l,brightness:this._deviceBrightness(n,r),temperature:(n==null?void 0:n.temperature)||r.temperature||r.current_temperature,humidity:(n==null?void 0:n.humidity)||r.humidity,icon:B(n==null?void 0:n.icon,r.icon),attributes:r,actionDescriptors:Array.isArray(n==null?void 0:n.action_descriptors)?n.action_descriptors.filter(d=>d&&typeof d=="object"&&d.available===!0):[]})}return e.length===0?!1:(this._devices=e,!0)}_gatewayRowHasRuntimeState(t){var e;return!!B(t==null?void 0:t.state,(e=t==null?void 0:t.attributes)==null?void 0:e.state)}_deviceBrightness(t,e){const n=(t==null?void 0:t.brightness_pct)??(t==null?void 0:t.brightness)??(e==null?void 0:e.brightness_pct)??(e==null?void 0:e.brightness);if(n==null||n==="")return;const s=Number(n);if(Number.isFinite(s))return s>100?Math.round(s/255*100):Math.round(s)}_deviceEntityId(t){return He(t)}_deviceName(t,e){var n;return B(t==null?void 0:t.name,t==null?void 0:t.friendly_name,(n=t==null?void 0:t.attributes)==null?void 0:n.friendly_name,e)}_deviceRoom(t){return B(t==null?void 0:t.room,t==null?void 0:t.area)}_deviceRoomId(t,e=""){return Ki(e,t==null?void 0:t.space_id,t==null?void 0:t.room,t==null?void 0:t.area)}static getInstance(){return dt.instance||(dt.instance=new dt),dt.instance}subscribe(t){return this._listeners.push(t),this._backgroundPollPaused||((typeof document>"u"||document.visibilityState!=="hidden")&&this._startBackgroundPollTimer(),this._refreshManagedDevicesInBackground()),(this._devices.length>0||this._aiState.lastAction)&&t(this._devices,this._aiState,this._energyStats,this._frigateEvents,this._rooms,this._criticalFrigateEvent,this._feeds),()=>{this._listeners=this._listeners.filter(e=>e!==t),this._listeners.length===0&&this._stopBackgroundPollTimer()}}subscribeAuthorizationRequired(t){return this._authorizationFailureListeners.push(t),()=>{this._authorizationFailureListeners=this._authorizationFailureListeners.filter(e=>e!==t)}}processSnapshotFrigateEvents(t){const e=t["sensor.smart_agent_status"];e&&(e.attributes.frigate_events&&(this._frigateEvents=e.attributes.frigate_events),this._criticalFrigateEvent=e.attributes.critical_frigate_event||null)}processSnapshotEnergyStats(t){const e=t["sensor.smart_agent_config"];if(e&&e.attributes.energy_stats){const n=e.attributes.energy_stats;Array.isArray(n)?this._energyStats=[...n]:typeof n=="object"&&(this._energyStats=Object.values(n))}}processSnapshotAIState(t){const e=t["sensor.smart_agent_status"],n=t["text.smart_agent_last_action"];if(e){this._aiState.status=e.state;const s=e.attributes.action_history;Array.isArray(s)&&(this._aiState.actionHistory=[...s]),this._aiState.lastCorrection=e.attributes.last_correction||"",this._aiState.recentAiActions=e.attributes.recent_ai_actions||[],this._aiState.voiceStatus=e.attributes.voice_status||"idle",this._aiState.voiceReply=e.attributes.voice_reply||"",this._aiState.lastStt=e.attributes.last_stt||""}n&&n.state!==this._aiState.lastAction&&(this._aiState.lastAction=n.state,n.state&&n.state!=="unknown"&&(this._aiState.actionHistory=[n.state,...this._aiState.actionHistory.filter(s=>s!==n.state)].slice(0,5)))}processLegacySnapshot(t){const e=t["sensor.smart_agent_config"];if(e&&e.attributes.device_count!==void 0){const s=this._last_count||0;e.attributes.device_count!==s&&(this._last_count=e.attributes.device_count,this._refreshManagedDevicesInBackground())}const n=[];for(const[s,r]of Object.entries(t)){const o=this._managedDevicesInfo.get(s.toLowerCase());if(!o)continue;const a=s.split(".")[0],c=o.room||this._guessRoom(s,r),l=o.roomId||this._mapRoomToId(c);n.push({id:s,type:this._mapDomainToType(a),name:o.name||r.attributes.friendly_name||s,room:c,roomId:l,state:r.state,brightness:r.attributes.brightness?Math.round(r.attributes.brightness/255*100):void 0,temperature:r.attributes.temperature||r.attributes.current_temperature,humidity:r.attributes.humidity,icon:r.attributes.icon,attributes:r.attributes,actionDescriptors:o.actionDescriptors.filter(d=>d.available===!0)})}this._devices=n}_mapRoomToId(t){return Bt(t)}_mapDomainToType(t){return t==="binary_sensor"?"sensor":t}_guessRoom(t,e){const n=(e.attributes.friendly_name||"").toLowerCase(),s=t.toLowerCase();return n.includes("客厅")||s.includes("living")?"客厅":n.includes("厨房")||s.includes("kitchen")?"厨房":n.includes("书房")||s.includes("study")?"书房":n.includes("卧室")||s.includes("bedroom")?"卧室":"未分类"}_notifyListeners(){this._listeners.forEach(t=>t(this._devices,this._aiState,this._energyStats,this._frigateEvents,this._rooms,this._criticalFrigateEvent,this._feeds))}getDevices(){return this._devices}getAuthToken(){return typeof localStorage>"u"?"":localStorage.getItem("screen_token")||""}getGatewayUrl(){var e,n;if(typeof localStorage>"u")return"";let t=(localStorage.getItem("sa_gateway_base")||"").trim();return!t||typeof window<"u"&&((n=(e=window.location)==null?void 0:e.origin)!=null&&n.includes(":5173"))?"":(!t.startsWith("http://")&&!t.startsWith("https://")&&(t=`http://${t}`),t.endsWith("/")?t.slice(0,-1):t)}setGatewayUrl(t){if(typeof localStorage>"u")return;const e=String(t||"").trim();e?localStorage.setItem("sa_gateway_base",e):localStorage.removeItem("sa_gateway_base")}refreshDevicesNow(){return this.refreshManagedDevices()}connect(){return this.resumeBackgroundPolling(),this.refreshManagedDevices()}}const xt=dt.getInstance();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ut=globalThis,Ve=Ut.ShadowRoot&&(Ut.ShadyCSS===void 0||Ut.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ge=Symbol(),ni=new WeakMap;let Yi=class{constructor(t,e,n){if(this._$cssResult$=!0,n!==Ge)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(Ve&&t===void 0){const n=e!==void 0&&e.length===1;n&&(t=ni.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),n&&ni.set(e,t))}return t}toString(){return this.cssText}};const jn=i=>new Yi(typeof i=="string"?i:i+"",void 0,Ge),N=(i,...t)=>{const e=i.length===1?i[0]:t.reduce((n,s,r)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+i[r+1],i[0]);return new Yi(e,i,Ge)},Hn=(i,t)=>{if(Ve)i.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const n=document.createElement("style"),s=Ut.litNonce;s!==void 0&&n.setAttribute("nonce",s),n.textContent=e.cssText,i.appendChild(n)}},si=Ve?i=>i:i=>i instanceof CSSStyleSheet?(t=>{let e="";for(const n of t.cssRules)e+=n.cssText;return jn(e)})(i):i;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:Wn,defineProperty:Vn,getOwnPropertyDescriptor:Gn,getOwnPropertyNames:Jn,getOwnPropertySymbols:Kn,getPrototypeOf:Yn}=Object,Z=globalThis,ri=Z.trustedTypes,Qn=ri?ri.emptyScript:"",le=Z.reactiveElementPolyfillSupport,Ct=(i,t)=>i,jt={toAttribute(i,t){switch(t){case Boolean:i=i?Qn:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,t){let e=i;switch(t){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},Je=(i,t)=>!Wn(i,t),oi={attribute:!0,type:String,converter:jt,reflect:!1,useDefault:!1,hasChanged:Je};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Z.litPropertyMetadata??(Z.litPropertyMetadata=new WeakMap);let lt=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=oi){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const n=Symbol(),s=this.getPropertyDescriptor(t,n,e);s!==void 0&&Vn(this.prototype,t,s)}}static getPropertyDescriptor(t,e,n){const{get:s,set:r}=Gn(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:s,set(o){const a=s==null?void 0:s.call(this);r==null||r.call(this,o),this.requestUpdate(t,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??oi}static _$Ei(){if(this.hasOwnProperty(Ct("elementProperties")))return;const t=Yn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ct("properties"))){const e=this.properties,n=[...Jn(e),...Kn(e)];for(const s of n)this.createProperty(s,e[s])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[n,s]of e)this.elementProperties.set(n,s)}this._$Eh=new Map;for(const[e,n]of this.elementProperties){const s=this._$Eu(e,n);s!==void 0&&this._$Eh.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const n=new Set(t.flat(1/0).reverse());for(const s of n)e.unshift(si(s))}else t!==void 0&&e.push(si(t));return e}static _$Eu(t,e){const n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const n of e.keys())this.hasOwnProperty(n)&&(t.set(n,this[n]),delete this[n]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Hn(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var n;return(n=e.hostConnected)==null?void 0:n.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var n;return(n=e.hostDisconnected)==null?void 0:n.call(e)})}attributeChangedCallback(t,e,n){this._$AK(t,n)}_$ET(t,e){var r;const n=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,n);if(s!==void 0&&n.reflect===!0){const o=(((r=n.converter)==null?void 0:r.toAttribute)!==void 0?n.converter:jt).toAttribute(e,n.type);this._$Em=t,o==null?this.removeAttribute(s):this.setAttribute(s,o),this._$Em=null}}_$AK(t,e){var r,o;const n=this.constructor,s=n._$Eh.get(t);if(s!==void 0&&this._$Em!==s){const a=n.getPropertyOptions(s),c=typeof a.converter=="function"?{fromAttribute:a.converter}:((r=a.converter)==null?void 0:r.fromAttribute)!==void 0?a.converter:jt;this._$Em=s;const l=c.fromAttribute(e,a.type);this[s]=l??((o=this._$Ej)==null?void 0:o.get(s))??l,this._$Em=null}}requestUpdate(t,e,n,s=!1,r){var o;if(t!==void 0){const a=this.constructor;if(s===!1&&(r=this[t]),n??(n=a.getPropertyOptions(t)),!((n.hasChanged??Je)(r,e)||n.useDefault&&n.reflect&&r===((o=this._$Ej)==null?void 0:o.get(t))&&!this.hasAttribute(a._$Eu(t,n))))return;this.C(t,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:n,reflect:s,wrapped:r},o){n&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),r!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||n||(e=void 0),this._$AL.set(t,e)),s===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var n;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}const s=this.constructor.elementProperties;if(s.size>0)for(const[r,o]of s){const{wrapped:a}=o,c=this[r];a!==!0||this._$AL.has(r)||c===void 0||this.C(r,void 0,o,c)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),(n=this._$EO)==null||n.forEach(s=>{var r;return(r=s.hostUpdate)==null?void 0:r.call(s)}),this.update(e)):this._$EM()}catch(s){throw t=!1,this._$EM(),s}t&&this._$AE(e)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(n=>{var s;return(s=n.hostUpdated)==null?void 0:s.call(n)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};lt.elementStyles=[],lt.shadowRootOptions={mode:"open"},lt[Ct("elementProperties")]=new Map,lt[Ct("finalized")]=new Map,le==null||le({ReactiveElement:lt}),(Z.reactiveElementVersions??(Z.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const $t=globalThis,ai=i=>i,Ht=$t.trustedTypes,ci=Ht?Ht.createPolicy("lit-html",{createHTML:i=>i}):void 0,Qi="$lit$",X=`lit$${Math.random().toFixed(9).slice(2)}$`,Xi="?"+X,Xn=`<${Xi}>`,nt=document,Pt=()=>nt.createComment(""),Rt=i=>i===null||typeof i!="object"&&typeof i!="function",Ke=Array.isArray,Zn=i=>Ke(i)||typeof(i==null?void 0:i[Symbol.iterator])=="function",de=`[ 	
\f\r]`,St=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,li=/-->/g,di=/>/g,tt=RegExp(`>|${de}(?:([^\\s"'>=/]+)(${de}*=${de}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ui=/'/g,hi=/"/g,Zi=/^(?:script|style|textarea|title)$/i,ts=i=>(t,...e)=>({_$litType$:i,strings:t,values:e}),p=ts(1),ft=Symbol.for("lit-noChange"),q=Symbol.for("lit-nothing"),pi=new WeakMap,et=nt.createTreeWalker(nt,129);function tn(i,t){if(!Ke(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return ci!==void 0?ci.createHTML(t):t}const es=(i,t)=>{const e=i.length-1,n=[];let s,r=t===2?"<svg>":t===3?"<math>":"",o=St;for(let a=0;a<e;a++){const c=i[a];let l,d,u=-1,h=0;for(;h<c.length&&(o.lastIndex=h,d=o.exec(c),d!==null);)h=o.lastIndex,o===St?d[1]==="!--"?o=li:d[1]!==void 0?o=di:d[2]!==void 0?(Zi.test(d[2])&&(s=RegExp("</"+d[2],"g")),o=tt):d[3]!==void 0&&(o=tt):o===tt?d[0]===">"?(o=s??St,u=-1):d[1]===void 0?u=-2:(u=o.lastIndex-d[2].length,l=d[1],o=d[3]===void 0?tt:d[3]==='"'?hi:ui):o===hi||o===ui?o=tt:o===li||o===di?o=St:(o=tt,s=void 0);const f=o===tt&&i[a+1].startsWith("/>")?" ":"";r+=o===St?c+Xn:u>=0?(n.push(l),c.slice(0,u)+Qi+c.slice(u)+X+f):c+X+(u===-2?a:f)}return[tn(i,r+(i[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]};class Tt{constructor({strings:t,_$litType$:e},n){let s;this.parts=[];let r=0,o=0;const a=t.length-1,c=this.parts,[l,d]=es(t,e);if(this.el=Tt.createElement(l,n),et.currentNode=this.el.content,e===2||e===3){const u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(s=et.nextNode())!==null&&c.length<a;){if(s.nodeType===1){if(s.hasAttributes())for(const u of s.getAttributeNames())if(u.endsWith(Qi)){const h=d[o++],f=s.getAttribute(u).split(X),m=/([.?@])?(.*)/.exec(h);c.push({type:1,index:r,name:m[2],strings:f,ctor:m[1]==="."?ns:m[1]==="?"?ss:m[1]==="@"?rs:Zt}),s.removeAttribute(u)}else u.startsWith(X)&&(c.push({type:6,index:r}),s.removeAttribute(u));if(Zi.test(s.tagName)){const u=s.textContent.split(X),h=u.length-1;if(h>0){s.textContent=Ht?Ht.emptyScript:"";for(let f=0;f<h;f++)s.append(u[f],Pt()),et.nextNode(),c.push({type:2,index:++r});s.append(u[h],Pt())}}}else if(s.nodeType===8)if(s.data===Xi)c.push({type:2,index:r});else{let u=-1;for(;(u=s.data.indexOf(X,u+1))!==-1;)c.push({type:7,index:r}),u+=X.length-1}r++}}static createElement(t,e){const n=nt.createElement("template");return n.innerHTML=t,n}}function gt(i,t,e=i,n){var o,a;if(t===ft)return t;let s=n!==void 0?(o=e._$Co)==null?void 0:o[n]:e._$Cl;const r=Rt(t)?void 0:t._$litDirective$;return(s==null?void 0:s.constructor)!==r&&((a=s==null?void 0:s._$AO)==null||a.call(s,!1),r===void 0?s=void 0:(s=new r(i),s._$AT(i,e,n)),n!==void 0?(e._$Co??(e._$Co=[]))[n]=s:e._$Cl=s),s!==void 0&&(t=gt(i,s._$AS(i,t.values),s,n)),t}class is{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:n}=this._$AD,s=((t==null?void 0:t.creationScope)??nt).importNode(e,!0);et.currentNode=s;let r=et.nextNode(),o=0,a=0,c=n[0];for(;c!==void 0;){if(o===c.index){let l;c.type===2?l=new zt(r,r.nextSibling,this,t):c.type===1?l=new c.ctor(r,c.name,c.strings,this,t):c.type===6&&(l=new os(r,this,t)),this._$AV.push(l),c=n[++a]}o!==(c==null?void 0:c.index)&&(r=et.nextNode(),o++)}return et.currentNode=nt,s}p(t){let e=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(t,n,e),e+=n.strings.length-2):n._$AI(t[e])),e++}}class zt{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,n,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=n,this.options=s,this._$Cv=(s==null?void 0:s.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=gt(this,t,e),Rt(t)?t===q||t==null||t===""?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==ft&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Zn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&Rt(this._$AH)?this._$AA.nextSibling.data=t:this.T(nt.createTextNode(t)),this._$AH=t}$(t){var r;const{values:e,_$litType$:n}=t,s=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Tt.createElement(tn(n.h,n.h[0]),this.options)),n);if(((r=this._$AH)==null?void 0:r._$AD)===s)this._$AH.p(e);else{const o=new is(s,this),a=o.u(this.options);o.p(e),this.T(a),this._$AH=o}}_$AC(t){let e=pi.get(t.strings);return e===void 0&&pi.set(t.strings,e=new Tt(t)),e}k(t){Ke(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let n,s=0;for(const r of t)s===e.length?e.push(n=new zt(this.O(Pt()),this.O(Pt()),this,this.options)):n=e[s],n._$AI(r),s++;s<e.length&&(this._$AR(n&&n._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){var n;for((n=this._$AP)==null?void 0:n.call(this,!1,!0,e);t!==this._$AB;){const s=ai(t).nextSibling;ai(t).remove(),t=s}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}}class Zt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,n,s,r){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=q}_$AI(t,e=this,n,s){const r=this.strings;let o=!1;if(r===void 0)t=gt(this,t,e,0),o=!Rt(t)||t!==this._$AH&&t!==ft,o&&(this._$AH=t);else{const a=t;let c,l;for(t=r[0],c=0;c<r.length-1;c++)l=gt(this,a[n+c],e,c),l===ft&&(l=this._$AH[c]),o||(o=!Rt(l)||l!==this._$AH[c]),l===q?t=q:t!==q&&(t+=(l??"")+r[c+1]),this._$AH[c]=l}o&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class ns extends Zt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class ss extends Zt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class rs extends Zt{constructor(t,e,n,s,r){super(t,e,n,s,r),this.type=5}_$AI(t,e=this){if((t=gt(this,t,e,0)??q)===ft)return;const n=this._$AH,s=t===q&&n!==q||t.capture!==n.capture||t.once!==n.once||t.passive!==n.passive,r=t!==q&&(n===q||s);s&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}}class os{constructor(t,e,n){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(t){gt(this,t)}}const ue=$t.litHtmlPolyfillSupport;ue==null||ue(Tt,zt),($t.litHtmlVersions??($t.litHtmlVersions=[])).push("3.3.2");const as=(i,t,e)=>{const n=(e==null?void 0:e.renderBefore)??t;let s=n._$litPart$;if(s===void 0){const r=(e==null?void 0:e.renderBefore)??null;n._$litPart$=s=new zt(t.insertBefore(Pt(),r),r,void 0,e??{})}return s._$AI(i),s};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const it=globalThis;class M extends lt{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=as(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return ft}}var Gi;M._$litElement$=!0,M.finalized=!0,(Gi=it.litElementHydrateSupport)==null||Gi.call(it,{LitElement:M});const he=it.litElementPolyfillSupport;he==null||he({LitElement:M});(it.litElementVersions??(it.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const z=i=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(i,t)}):customElements.define(i,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const cs={attribute:!0,type:String,converter:jt,reflect:!1,hasChanged:Je},ls=(i=cs,t,e)=>{const{kind:n,metadata:s}=e;let r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),n==="setter"&&((i=Object.create(i)).wrapped=!0),r.set(e.name,i),n==="accessor"){const{name:o}=e;return{set(a){const c=t.get.call(this);t.set.call(this,a),this.requestUpdate(o,c,i,!0,a)},init(a){return a!==void 0&&this.C(o,void 0,i,a),a}}}if(n==="setter"){const{name:o}=e;return function(a){const c=this[o];t.call(this,a),this.requestUpdate(o,c,i,!0,a)}}throw Error("Unsupported decorator location: "+n)};function I(i){return(t,e)=>typeof e=="object"?ls(i,t,e):((n,s,r)=>{const o=s.hasOwnProperty(r);return s.constructor.createProperty(r,n),o?Object.getOwnPropertyDescriptor(s,r):void 0})(i,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function P(i){return I({...i,state:!0,attribute:!1})}const L=N`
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
`,ds=N`
  .pairing-connect-button {
    box-shadow: 0 20px 40px rgba(179, 136, 255, 0.3);
  }
  .pairing-connect-button:hover {
    transform: scale(1.02) translateY(-4px);
    box-shadow: 0 25px 50px rgba(179, 136, 255, 0.4);
  }
`;function us(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var ct={},pe,fi;function hs(){return fi||(fi=1,pe=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),pe}var fe={},Q={},gi;function rt(){if(gi)return Q;gi=1;let i;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Q.getSymbolSize=function(n){if(!n)throw new Error('"version" cannot be null or undefined');if(n<1||n>40)throw new Error('"version" should be in range from 1 to 40');return n*4+17},Q.getSymbolTotalCodewords=function(n){return t[n]},Q.getBCHDigit=function(e){let n=0;for(;e!==0;)n++,e>>>=1;return n},Q.setToSJISFunction=function(n){if(typeof n!="function")throw new Error('"toSJISFunc" is not a valid function.');i=n},Q.isKanjiModeEnabled=function(){return typeof i<"u"},Q.toSJIS=function(n){return i(n)},Q}var ge={},mi;function Ye(){return mi||(mi=1,(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+e)}}i.isValid=function(n){return n&&typeof n.bit<"u"&&n.bit>=0&&n.bit<4},i.from=function(n,s){if(i.isValid(n))return n;try{return t(n)}catch{return s}}})(ge)),ge}var me,vi;function ps(){if(vi)return me;vi=1;function i(){this.buffer=[],this.length=0}return i.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let n=0;n<e;n++)this.putBit((t>>>e-n-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},me=i,me}var ve,_i;function fs(){if(_i)return ve;_i=1;function i(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return i.prototype.set=function(t,e,n,s){const r=t*this.size+e;this.data[r]=n,s&&(this.reservedBit[r]=!0)},i.prototype.get=function(t,e){return this.data[t*this.size+e]},i.prototype.xor=function(t,e,n){this.data[t*this.size+e]^=n},i.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},ve=i,ve}var _e={},bi;function gs(){return bi||(bi=1,(function(i){const t=rt().getSymbolSize;i.getRowColCoords=function(n){if(n===1)return[];const s=Math.floor(n/7)+2,r=t(n),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let c=1;c<s-1;c++)a[c]=a[c-1]-o;return a.push(6),a.reverse()},i.getPositions=function(n){const s=[],r=i.getRowColCoords(n),o=r.length;for(let a=0;a<o;a++)for(let c=0;c<o;c++)a===0&&c===0||a===0&&c===o-1||a===o-1&&c===0||s.push([r[a],r[c]]);return s}})(_e)),_e}var be={},yi;function ms(){if(yi)return be;yi=1;const i=rt().getSymbolSize,t=7;return be.getPositions=function(n){const s=i(n);return[[0,0],[s-t,0],[0,s-t]]},be}var ye={},wi;function vs(){return wi||(wi=1,(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};i.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},i.from=function(s){return i.isValid(s)?parseInt(s,10):void 0},i.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,c=0,l=null,d=null;for(let u=0;u<r;u++){a=c=0,l=d=null;for(let h=0;h<r;h++){let f=s.get(u,h);f===l?a++:(a>=5&&(o+=t.N1+(a-5)),l=f,a=1),f=s.get(h,u),f===d?c++:(c>=5&&(o+=t.N1+(c-5)),d=f,c=1)}a>=5&&(o+=t.N1+(a-5)),c>=5&&(o+=t.N1+(c-5))}return o},i.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let c=0;c<r-1;c++){const l=s.get(a,c)+s.get(a,c+1)+s.get(a+1,c)+s.get(a+1,c+1);(l===4||l===0)&&o++}return o*t.N2},i.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,c=0;for(let l=0;l<r;l++){a=c=0;for(let d=0;d<r;d++)a=a<<1&2047|s.get(l,d),d>=10&&(a===1488||a===93)&&o++,c=c<<1&2047|s.get(d,l),d>=10&&(c===1488||c===93)&&o++}return o*t.N3},i.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let c=0;c<o;c++)r+=s.data[c];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(n,s,r){switch(n){case i.Patterns.PATTERN000:return(s+r)%2===0;case i.Patterns.PATTERN001:return s%2===0;case i.Patterns.PATTERN010:return r%3===0;case i.Patterns.PATTERN011:return(s+r)%3===0;case i.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case i.Patterns.PATTERN101:return s*r%2+s*r%3===0;case i.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case i.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+n)}}i.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let c=0;c<o;c++)r.isReserved(c,a)||r.xor(c,a,e(s,c,a))},i.getBestMask=function(s,r){const o=Object.keys(i.Patterns).length;let a=0,c=1/0;for(let l=0;l<o;l++){r(l),i.applyMask(l,s);const d=i.getPenaltyN1(s)+i.getPenaltyN2(s)+i.getPenaltyN3(s)+i.getPenaltyN4(s);i.applyMask(l,s),d<c&&(c=d,a=l)}return a}})(ye)),ye}var qt={},xi;function en(){if(xi)return qt;xi=1;const i=Ye(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return qt.getBlocksCount=function(s,r){switch(r){case i.L:return t[(s-1)*4+0];case i.M:return t[(s-1)*4+1];case i.Q:return t[(s-1)*4+2];case i.H:return t[(s-1)*4+3];default:return}},qt.getTotalCodewordsCount=function(s,r){switch(r){case i.L:return e[(s-1)*4+0];case i.M:return e[(s-1)*4+1];case i.Q:return e[(s-1)*4+2];case i.H:return e[(s-1)*4+3];default:return}},qt}var we={},Et={},Si;function _s(){if(Si)return Et;Si=1;const i=new Uint8Array(512),t=new Uint8Array(256);return(function(){let n=1;for(let s=0;s<255;s++)i[s]=n,t[n]=s,n<<=1,n&256&&(n^=285);for(let s=255;s<512;s++)i[s]=i[s-255]})(),Et.log=function(n){if(n<1)throw new Error("log("+n+")");return t[n]},Et.exp=function(n){return i[n]},Et.mul=function(n,s){return n===0||s===0?0:i[t[n]+t[s]]},Et}var Ei;function bs(){return Ei||(Ei=1,(function(i){const t=_s();i.mul=function(n,s){const r=new Uint8Array(n.length+s.length-1);for(let o=0;o<n.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(n[o],s[a]);return r},i.mod=function(n,s){let r=new Uint8Array(n);for(;r.length-s.length>=0;){const o=r[0];for(let c=0;c<s.length;c++)r[c]^=t.mul(s[c],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},i.generateECPolynomial=function(n){let s=new Uint8Array([1]);for(let r=0;r<n;r++)s=i.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(we)),we}var xe,Ai;function ys(){if(Ai)return xe;Ai=1;const i=bs();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(n){this.degree=n,this.genPoly=i.generateECPolynomial(this.degree)},t.prototype.encode=function(n){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(n.length+this.degree);s.set(n);const r=i.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},xe=t,xe}var Se={},Ee={},Ae={},Ci;function nn(){return Ci||(Ci=1,Ae.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Ae}var G={},$i;function sn(){if($i)return G;$i=1;const i="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const n="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;G.KANJI=new RegExp(e,"g"),G.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),G.BYTE=new RegExp(n,"g"),G.NUMERIC=new RegExp(i,"g"),G.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+i+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return G.testKanji=function(c){return s.test(c)},G.testNumeric=function(c){return r.test(c)},G.testAlphanumeric=function(c){return o.test(c)},G}var ki;function ot(){return ki||(ki=1,(function(i){const t=nn(),e=sn();i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},i.getBestModeForData=function(r){return e.testNumeric(r)?i.NUMERIC:e.testAlphanumeric(r)?i.ALPHANUMERIC:e.testKanji(r)?i.KANJI:i.BYTE},i.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},i.isValid=function(r){return r&&r.bit&&r.ccBits};function n(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+s)}}i.from=function(r,o){if(i.isValid(r))return r;try{return n(r)}catch{return o}}})(Ee)),Ee}var Pi;function ws(){return Pi||(Pi=1,(function(i){const t=rt(),e=en(),n=Ye(),s=ot(),r=nn(),o=7973,a=t.getBCHDigit(o);function c(h,f,m){for(let g=1;g<=40;g++)if(f<=i.getCapacity(g,m,h))return g}function l(h,f){return s.getCharCountIndicator(h,f)+4}function d(h,f){let m=0;return h.forEach(function(g){const R=l(g.mode,f);m+=R+g.getBitsLength()}),m}function u(h,f){for(let m=1;m<=40;m++)if(d(h,m)<=i.getCapacity(m,f,s.MIXED))return m}i.from=function(f,m){return r.isValid(f)?parseInt(f,10):m},i.getCapacity=function(f,m,g){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof g>"u"&&(g=s.BYTE);const R=t.getSymbolTotalCodewords(f),b=e.getTotalCodewordsCount(f,m),T=(R-b)*8;if(g===s.MIXED)return T;const S=T-l(g,f);switch(g){case s.NUMERIC:return Math.floor(S/10*3);case s.ALPHANUMERIC:return Math.floor(S/11*2);case s.KANJI:return Math.floor(S/13);case s.BYTE:default:return Math.floor(S/8)}},i.getBestVersionForData=function(f,m){let g;const R=n.from(m,n.M);if(Array.isArray(f)){if(f.length>1)return u(f,R);if(f.length===0)return 1;g=f[0]}else g=f;return c(g.mode,g.getLength(),R)},i.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let m=f<<12;for(;t.getBCHDigit(m)-a>=0;)m^=o<<t.getBCHDigit(m)-a;return f<<12|m}})(Se)),Se}var Ce={},Ri;function xs(){if(Ri)return Ce;Ri=1;const i=rt(),t=1335,e=21522,n=i.getBCHDigit(t);return Ce.getEncodedBits=function(r,o){const a=r.bit<<3|o;let c=a<<10;for(;i.getBCHDigit(c)-n>=0;)c^=t<<i.getBCHDigit(c)-n;return(a<<10|c)^e},Ce}var $e={},ke,Ti;function Ss(){if(Ti)return ke;Ti=1;const i=ot();function t(e){this.mode=i.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(n){return 10*Math.floor(n/3)+(n%3?n%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(n){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),n.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),n.put(o,a*3+1))},ke=t,ke}var Pe,Ii;function Es(){if(Ii)return Pe;Ii=1;const i=ot(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(n){this.mode=i.ALPHANUMERIC,this.data=n}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},Pe=e,Pe}var Re,Di;function As(){if(Di)return Re;Di=1;const i=ot();function t(e){this.mode=i.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(n){return n*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let n=0,s=this.data.length;n<s;n++)e.put(this.data[n],8)},Re=t,Re}var Te,Oi;function Cs(){if(Oi)return Te;Oi=1;const i=ot(),t=rt();function e(n){this.mode=i.KANJI,this.data=n}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(n){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),n.put(r,13)}},Te=e,Te}var Ie={exports:{}},Mi;function $s(){return Mi||(Mi=1,(function(i){var t={single_source_shortest_paths:function(e,n,s){var r={},o={};o[n]=0;var a=t.PriorityQueue.make();a.push(n,0);for(var c,l,d,u,h,f,m,g,R;!a.empty();){c=a.pop(),l=c.value,u=c.cost,h=e[l]||{};for(d in h)h.hasOwnProperty(d)&&(f=h[d],m=u+f,g=o[d],R=typeof o[d]>"u",(R||g>m)&&(o[d]=m,a.push(d,m),r[d]=l))}if(typeof s<"u"&&typeof o[s]>"u"){var b=["Could not find a path from ",n," to ",s,"."].join("");throw new Error(b)}return r},extract_shortest_path_from_predecessor_list:function(e,n){for(var s=[],r=n;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,n,s){var r=t.single_source_shortest_paths(e,n,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var n=t.PriorityQueue,s={},r;e=e||{};for(r in n)n.hasOwnProperty(r)&&(s[r]=n[r]);return s.queue=[],s.sorter=e.sorter||n.default_sorter,s},default_sorter:function(e,n){return e.cost-n.cost},push:function(e,n){var s={value:e,cost:n};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=t})(Ie)),Ie.exports}var Ni;function ks(){return Ni||(Ni=1,(function(i){const t=ot(),e=Ss(),n=Es(),s=As(),r=Cs(),o=sn(),a=rt(),c=$s();function l(b){return unescape(encodeURIComponent(b)).length}function d(b,T,S){const C=[];let F;for(;(F=b.exec(S))!==null;)C.push({data:F[0],index:F.index,mode:T,length:F[0].length});return C}function u(b){const T=d(o.NUMERIC,t.NUMERIC,b),S=d(o.ALPHANUMERIC,t.ALPHANUMERIC,b);let C,F;return a.isKanjiModeEnabled()?(C=d(o.BYTE,t.BYTE,b),F=d(o.KANJI,t.KANJI,b)):(C=d(o.BYTE_KANJI,t.BYTE,b),F=[]),T.concat(S,C,F).sort(function(E,x){return E.index-x.index}).map(function(E){return{data:E.data,mode:E.mode,length:E.length}})}function h(b,T){switch(T){case t.NUMERIC:return e.getBitsLength(b);case t.ALPHANUMERIC:return n.getBitsLength(b);case t.KANJI:return r.getBitsLength(b);case t.BYTE:return s.getBitsLength(b)}}function f(b){return b.reduce(function(T,S){const C=T.length-1>=0?T[T.length-1]:null;return C&&C.mode===S.mode?(T[T.length-1].data+=S.data,T):(T.push(S),T)},[])}function m(b){const T=[];for(let S=0;S<b.length;S++){const C=b[S];switch(C.mode){case t.NUMERIC:T.push([C,{data:C.data,mode:t.ALPHANUMERIC,length:C.length},{data:C.data,mode:t.BYTE,length:C.length}]);break;case t.ALPHANUMERIC:T.push([C,{data:C.data,mode:t.BYTE,length:C.length}]);break;case t.KANJI:T.push([C,{data:C.data,mode:t.BYTE,length:l(C.data)}]);break;case t.BYTE:T.push([{data:C.data,mode:t.BYTE,length:l(C.data)}])}}return T}function g(b,T){const S={},C={start:{}};let F=["start"];for(let _=0;_<b.length;_++){const E=b[_],x=[];for(let v=0;v<E.length;v++){const $=E[v],y=""+_+v;x.push(y),S[y]={node:$,lastCount:0},C[y]={};for(let A=0;A<F.length;A++){const w=F[A];S[w]&&S[w].node.mode===$.mode?(C[w][y]=h(S[w].lastCount+$.length,$.mode)-h(S[w].lastCount,$.mode),S[w].lastCount+=$.length):(S[w]&&(S[w].lastCount=$.length),C[w][y]=h($.length,$.mode)+4+t.getCharCountIndicator($.mode,T))}}F=x}for(let _=0;_<F.length;_++)C[F[_]].end=0;return{map:C,table:S}}function R(b,T){let S;const C=t.getBestModeForData(b);if(S=t.from(T,C),S!==t.BYTE&&S.bit<C.bit)throw new Error('"'+b+'" cannot be encoded with mode '+t.toString(S)+`.
 Suggested mode is: `+t.toString(C));switch(S===t.KANJI&&!a.isKanjiModeEnabled()&&(S=t.BYTE),S){case t.NUMERIC:return new e(b);case t.ALPHANUMERIC:return new n(b);case t.KANJI:return new r(b);case t.BYTE:return new s(b)}}i.fromArray=function(T){return T.reduce(function(S,C){return typeof C=="string"?S.push(R(C,null)):C.data&&S.push(R(C.data,C.mode)),S},[])},i.fromString=function(T,S){const C=u(T,a.isKanjiModeEnabled()),F=m(C),_=g(F,S),E=c.find_path(_.map,"start","end"),x=[];for(let v=1;v<E.length-1;v++)x.push(_.table[E[v]].node);return i.fromArray(f(x))},i.rawSplit=function(T){return i.fromArray(u(T,a.isKanjiModeEnabled()))}})($e)),$e}var Bi;function Ps(){if(Bi)return fe;Bi=1;const i=rt(),t=Ye(),e=ps(),n=fs(),s=gs(),r=ms(),o=vs(),a=en(),c=ys(),l=ws(),d=xs(),u=ot(),h=ks();function f(_,E){const x=_.size,v=r.getPositions(E);for(let $=0;$<v.length;$++){const y=v[$][0],A=v[$][1];for(let w=-1;w<=7;w++)if(!(y+w<=-1||x<=y+w))for(let k=-1;k<=7;k++)A+k<=-1||x<=A+k||(w>=0&&w<=6&&(k===0||k===6)||k>=0&&k<=6&&(w===0||w===6)||w>=2&&w<=4&&k>=2&&k<=4?_.set(y+w,A+k,!0,!0):_.set(y+w,A+k,!1,!0))}}function m(_){const E=_.size;for(let x=8;x<E-8;x++){const v=x%2===0;_.set(x,6,v,!0),_.set(6,x,v,!0)}}function g(_,E){const x=s.getPositions(E);for(let v=0;v<x.length;v++){const $=x[v][0],y=x[v][1];for(let A=-2;A<=2;A++)for(let w=-2;w<=2;w++)A===-2||A===2||w===-2||w===2||A===0&&w===0?_.set($+A,y+w,!0,!0):_.set($+A,y+w,!1,!0)}}function R(_,E){const x=_.size,v=l.getEncodedBits(E);let $,y,A;for(let w=0;w<18;w++)$=Math.floor(w/3),y=w%3+x-8-3,A=(v>>w&1)===1,_.set($,y,A,!0),_.set(y,$,A,!0)}function b(_,E,x){const v=_.size,$=d.getEncodedBits(E,x);let y,A;for(y=0;y<15;y++)A=($>>y&1)===1,y<6?_.set(y,8,A,!0):y<8?_.set(y+1,8,A,!0):_.set(v-15+y,8,A,!0),y<8?_.set(8,v-y-1,A,!0):y<9?_.set(8,15-y-1+1,A,!0):_.set(8,15-y-1,A,!0);_.set(v-8,8,1,!0)}function T(_,E){const x=_.size;let v=-1,$=x-1,y=7,A=0;for(let w=x-1;w>0;w-=2)for(w===6&&w--;;){for(let k=0;k<2;k++)if(!_.isReserved($,w-k)){let Y=!1;A<E.length&&(Y=(E[A]>>>y&1)===1),_.set($,w-k,Y),y--,y===-1&&(A++,y=7)}if($+=v,$<0||x<=$){$-=v,v=-v;break}}}function S(_,E,x){const v=new e;x.forEach(function(k){v.put(k.mode.bit,4),v.put(k.getLength(),u.getCharCountIndicator(k.mode,_)),k.write(v)});const $=i.getSymbolTotalCodewords(_),y=a.getTotalCodewordsCount(_,E),A=($-y)*8;for(v.getLengthInBits()+4<=A&&v.put(0,4);v.getLengthInBits()%8!==0;)v.putBit(0);const w=(A-v.getLengthInBits())/8;for(let k=0;k<w;k++)v.put(k%2?17:236,8);return C(v,_,E)}function C(_,E,x){const v=i.getSymbolTotalCodewords(E),$=a.getTotalCodewordsCount(E,x),y=v-$,A=a.getBlocksCount(E,x),w=v%A,k=A-w,Y=Math.floor(v/A),wt=Math.floor(y/A),hn=wt+1,Xe=Y-wt,pn=new c(Xe);let se=0;const Ft=new Array(A),Ze=new Array(A);let re=0;const fn=new Uint8Array(_.buffer);for(let at=0;at<A;at++){const ae=at<k?wt:hn;Ft[at]=fn.slice(se,se+ae),Ze[at]=pn.encode(Ft[at]),se+=ae,re=Math.max(re,ae)}const oe=new Uint8Array(v);let ti=0,J,K;for(J=0;J<re;J++)for(K=0;K<A;K++)J<Ft[K].length&&(oe[ti++]=Ft[K][J]);for(J=0;J<Xe;J++)for(K=0;K<A;K++)oe[ti++]=Ze[K][J];return oe}function F(_,E,x,v){let $;if(Array.isArray(_))$=h.fromArray(_);else if(typeof _=="string"){let Y=E;if(!Y){const wt=h.rawSplit(_);Y=l.getBestVersionForData(wt,x)}$=h.fromString(_,Y||40)}else throw new Error("Invalid data");const y=l.getBestVersionForData($,x);if(!y)throw new Error("The amount of data is too big to be stored in a QR Code");if(!E)E=y;else if(E<y)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+y+`.
`);const A=S(E,x,$),w=i.getSymbolSize(E),k=new n(w);return f(k,E),m(k),g(k,E),b(k,x,0),E>=7&&R(k,E),T(k,A),isNaN(v)&&(v=o.getBestMask(k,b.bind(null,k,x))),o.applyMask(v,k),b(k,x,v),{modules:k,version:E,errorCorrectionLevel:x,maskPattern:v,segments:$}}return fe.create=function(E,x){if(typeof E>"u"||E==="")throw new Error("No input text");let v=t.M,$,y;return typeof x<"u"&&(v=t.from(x.errorCorrectionLevel,t.M),$=l.from(x.version),y=o.from(x.maskPattern),x.toSJISFunc&&i.setToSJISFunction(x.toSJISFunc)),F(E,$,v,y)},fe}var De={},Oe={},zi;function rn(){return zi||(zi=1,(function(i){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let n=e.slice().replace("#","").split("");if(n.length<3||n.length===5||n.length>8)throw new Error("Invalid hex color: "+e);(n.length===3||n.length===4)&&(n=Array.prototype.concat.apply([],n.map(function(r){return[r,r]}))),n.length===6&&n.push("F","F");const s=parseInt(n.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+n.slice(0,6).join("")}}i.getOptions=function(n){n||(n={}),n.color||(n.color={});const s=typeof n.margin>"u"||n.margin===null||n.margin<0?4:n.margin,r=n.width&&n.width>=21?n.width:void 0,o=n.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(n.color.dark||"#000000ff"),light:t(n.color.light||"#ffffffff")},type:n.type,rendererOpts:n.rendererOpts||{}}},i.getScale=function(n,s){return s.width&&s.width>=n+s.margin*2?s.width/(n+s.margin*2):s.scale},i.getImageWidth=function(n,s){const r=i.getScale(n,s);return Math.floor((n+s.margin*2)*r)},i.qrToImageData=function(n,s,r){const o=s.modules.size,a=s.modules.data,c=i.getScale(o,r),l=Math.floor((o+r.margin*2)*c),d=r.margin*c,u=[r.color.light,r.color.dark];for(let h=0;h<l;h++)for(let f=0;f<l;f++){let m=(h*l+f)*4,g=r.color.light;if(h>=d&&f>=d&&h<l-d&&f<l-d){const R=Math.floor((h-d)/c),b=Math.floor((f-d)/c);g=u[a[R*o+b]?1:0]}n[m++]=g.r,n[m++]=g.g,n[m++]=g.b,n[m]=g.a}}})(Oe)),Oe}var Li;function Rs(){return Li||(Li=1,(function(i){const t=rn();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function n(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(r,o,a){let c=a,l=o;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),o||(l=n()),c=t.getOptions(c);const d=t.getImageWidth(r.modules.size,c),u=l.getContext("2d"),h=u.createImageData(d,d);return t.qrToImageData(h.data,r,c),e(u,l,d),u.putImageData(h,0,0),l},i.renderToDataURL=function(r,o,a){let c=a;typeof c>"u"&&(!o||!o.getContext)&&(c=o,o=void 0),c||(c={});const l=i.render(r,o,c),d=c.type||"image/png",u=c.rendererOpts||{};return l.toDataURL(d,u.quality)}})(De)),De}var Me={},Fi;function Ts(){if(Fi)return Me;Fi=1;const i=rn();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function n(s,r,o){let a="",c=0,l=!1,d=0;for(let u=0;u<s.length;u++){const h=Math.floor(u%r),f=Math.floor(u/r);!h&&!l&&(l=!0),s[u]?(d++,u>0&&h>0&&s[u-1]||(a+=l?e("M",h+o,.5+f+o):e("m",c,0),c=0,l=!1),h+1<r&&s[u+1]||(a+=e("h",d),d=0)):c++}return a}return Me.render=function(r,o,a){const c=i.getOptions(o),l=r.modules.size,d=r.modules.data,u=l+c.margin*2,h=c.color.light.a?"<path "+t(c.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(c.color.dark,"stroke")+' d="'+n(d,l,c.margin)+'"/>',m='viewBox="0 0 '+u+" "+u+'"',R='<svg xmlns="http://www.w3.org/2000/svg" '+(c.width?'width="'+c.width+'" height="'+c.width+'" ':"")+m+' shape-rendering="crispEdges">'+h+f+`</svg>
`;return typeof a=="function"&&a(null,R),R},Me}var qi;function Is(){if(qi)return ct;qi=1;const i=hs(),t=Ps(),e=Rs(),n=Ts();function s(r,o,a,c,l){const d=[].slice.call(arguments,1),u=d.length,h=typeof d[u-1]=="function";if(!h&&!i())throw new Error("Callback required as last argument");if(h){if(u<2)throw new Error("Too few arguments provided");u===2?(l=a,a=o,o=c=void 0):u===3&&(o.getContext&&typeof l>"u"?(l=c,c=void 0):(l=c,c=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=c=void 0):u===2&&!o.getContext&&(c=a,a=o,o=void 0),new Promise(function(f,m){try{const g=t.create(a,c);f(r(g,o,c))}catch(g){m(g)}})}try{const f=t.create(a,c);l(null,r(f,o,c))}catch(f){l(f)}}return ct.create=t.create,ct.toCanvas=s.bind(null,e.render),ct.toDataURL=s.bind(null,e.renderToDataURL),ct.toString=s.bind(null,function(r,o,a){return n.render(r,a)}),ct}var Ds=Is();const Os=us(Ds);var Ms=Object.defineProperty,Ns=Object.getOwnPropertyDescriptor,te=(i,t,e,n)=>{for(var s=n>1?void 0:n?Ns(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Ms(t,e,s),s};let mt=class extends M{constructor(){super(...arguments),this.variant="frosted",this.state="off",this.interactive=!1}render(){return p`
      <div
        class="card ${this.variant} ${this.interactive?"interactive":""}"
        data-state="${this.state}"
      >
        <div class="content">
          <slot></slot>
        </div>
      </div>
    `}};mt.styles=[L,N`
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
  `];te([I({type:String})],mt.prototype,"variant",2);te([I({type:String})],mt.prototype,"state",2);te([I({type:Boolean})],mt.prototype,"interactive",2);mt=te([z("glass-card")],mt);var Bs=Object.defineProperty,zs=Object.getOwnPropertyDescriptor,on=(i,t,e,n)=>{for(var s=n>1?void 0:n?zs(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Bs(t,e,s),s};let Wt=class extends M{constructor(){super(...arguments),this.checked=!1}render(){return p`
      <div
        class="toggle"
        ?data-checked="${this.checked}"
        @click="${i=>{i.stopPropagation();const t=!this.checked;this.dispatchEvent(new CustomEvent("change",{detail:t}))}}"
      >
        <div class="thumb"></div>
      </div>
    `}};Wt.styles=[L,N`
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
  `];on([I({type:Boolean})],Wt.prototype,"checked",2);Wt=on([z("glass-toggle")],Wt);var Ls=Object.defineProperty,Fs=Object.getOwnPropertyDescriptor,ee=(i,t,e,n)=>{for(var s=n>1?void 0:n?Fs(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Ls(t,e,s),s};let vt=class extends M{constructor(){super(...arguments),this.value=50,this.label="",this._isDragging=!1,this._handleMove=i=>{this._isDragging&&(i.cancelable&&i.preventDefault(),this._updateValue(i),this.dispatchEvent(new CustomEvent("input",{detail:this.value})))},this._handleEnd=()=>{this._isDragging&&(this._isDragging=!1,this.dispatchEvent(new CustomEvent("change",{detail:this.value}))),this._detachWindowListeners()}}render(){return p`
      <div class="container" @mousedown="${this._handleStart}" @touchstart="${this._handleStart}">
        <div class="track" id="track">
          <div class="fill" style="width: ${this.value}%"></div>
          <div class="thumb" style="left: ${this.value}%"></div>
        </div>
        <div class="value-display">${Math.round(this.value)}%</div>
      </div>
    `}_handleStart(i){this._isDragging=!0,this._updateValue(i);const t={passive:!1};window.addEventListener("mousemove",this._handleMove,t),window.addEventListener("mouseup",this._handleEnd,t),window.addEventListener("touchmove",this._handleMove,t),window.addEventListener("touchend",this._handleEnd,t)}disconnectedCallback(){super.disconnectedCallback(),this._isDragging=!1,this._detachWindowListeners()}_detachWindowListeners(){window.removeEventListener("mousemove",this._handleMove),window.removeEventListener("mouseup",this._handleEnd),window.removeEventListener("touchmove",this._handleMove),window.removeEventListener("touchend",this._handleEnd)}_updateValue(i){const t=this.renderRoot.querySelector("#track");if(!t)return;const e=t.getBoundingClientRect(),n="touches"in i?i.touches[0].clientX:i.clientX,r=Math.max(0,Math.min(n-e.left,e.width))/e.width*100;this.value!==r&&(this.value=r)}};vt.styles=[L,N`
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
  `];ee([I({type:Number})],vt.prototype,"value",2);ee([I({type:String})],vt.prototype,"label",2);ee([P()],vt.prototype,"_isDragging",2);vt=ee([z("glass-slider")],vt);var qs=Object.defineProperty,Us=Object.getOwnPropertyDescriptor,Qe=(i,t,e,n)=>{for(var s=n>1?void 0:n?Us(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&qs(t,e,s),s};let It=class extends M{constructor(){super(...arguments),this.rooms=[],this.activeRoom=""}render(){return p`
      <div class="nav-container">
        ${this.rooms.map(i=>p`
          <div
            class="nav-item"
            ?data-active="${this.activeRoom===i.id}"
            @click="${()=>this._selectRoom(i.id)}"
          >
            ${i.name}
          </div>
        `)}
      </div>
    `}_selectRoom(i){this.activeRoom=i,this.dispatchEvent(new CustomEvent("room-change",{detail:i}))}};It.styles=[L,N`
    :host {
      display: block;
      margin-bottom: 12px;
    }

    .nav-container {
      display: flex;
      gap: 10px;
      padding: 6px;
      overflow-x: auto;
      scrollbar-width: none;
    }

    .nav-container::-webkit-scrollbar {
      display: none;
    }

    .nav-item {
      padding: 9px 24px;
      border-radius: 999px;
      background: var(--t-nav-item, rgba(255, 255, 255, 0.03));
      border: 1px solid var(--t-nav-border, rgba(255, 255, 255, 0.05));
      color: var(--t-text-sec, rgba(240, 242, 245, 0.55));
      font-size: 14px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      letter-spacing: 0.3px;
    }

    .nav-item:hover {
      background: var(--t-card-hover, rgba(255, 255, 255, 0.07));
      color: var(--t-text, #F0F2F5);
      transform: translateY(-1px);
    }

    .nav-item[data-active] {
      background: linear-gradient(135deg,
        color-mix(in srgb, var(--ai-purple, #B388FF) 18%, transparent),
        color-mix(in srgb, var(--glass-primary, #7AB8FF) 12%, transparent)
      );
      border-color: color-mix(in srgb, var(--ai-purple, #B388FF) 50%, transparent);
      color: var(--ai-purple, #B388FF);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      transform: scale(1.04);
    }

    .nav-item[data-active]::after {
      content: '';
      position: absolute;
      bottom: 5px;
      left: 38%;
      right: 38%;
      height: 2px;
      background: var(--ai-purple, #B388FF);
      box-shadow: 0 0 10px var(--ai-purple, #B388FF);
      border-radius: 4px;
    }
  `];Qe([I({type:Array})],It.prototype,"rooms",2);Qe([I({type:String})],It.prototype,"activeRoom",2);It=Qe([z("glass-nav")],It);const yt=(i,t)=>{if(!i)return{light:"lightbulb",switch:"toggle_on",climate:"ac_unit",cover:"blinds",sensor:"sensors",binary_sensor:"sensors",scene:"scene",media_player:"play_circle",automation:"robot",fan:"fan"}[t||""]||"device_hub";const e=i.replace("mdi:","").replace(/-/g,"_"),n={white_balance_incandescent:"lightbulb",ceiling_light:"lightbulb",lamp:"lightbulb",wall_sconce:"lightbulb",floor_lamp:"lightbulb",led_strip:"lightbulb",weather_sunny:"sunny",weather_cloudy:"cloudy",weather_rainy:"rainy",weather_snowy:"snowy",thermometer:"thermostat",water_percent:"humidity_mid",motion_sensor:"motion_sensors",motion_sensor_off:"motion_sensors",shield_lock:"security",eye:"visibility",eye_outline:"visibility",eye_off:"visibility_off",eye_off_outline:"visibility_off",eye_circle:"visibility",eye_circle_outline:"visibility",cctv:"videocam",camera:"videocam",camera_outline:"videocam",camera_off:"videocam_off",video:"videocam",video_outline:"videocam",account:"person",account_outline:"person",account_multiple:"group",account_multiple_outline:"group",account_check:"how_to_reg",account_off:"person_off",run:"directions_run",walk:"directions_walk",human:"person",human_greeting:"waving_hand",window_shutter:"blinds",curtains:"blinds",door:"door_front",door_open:"door_open",door_closed:"door_front",air_conditioner:"ac_unit",television:"tv",speaker:"speaker",washing_machine:"local_laundry_service",dishwasher:"dishwasher_gen",fridge:"kitchen",coffee_maker:"coffee_maker",kettle:"kettle",microwave:"microwave",oven:"oven_gen",fan:"fan",robot_vacuum:"cleaning_services",power:"power_settings_new",power_plug:"electrical_services",power_plug_off:"electrical_services",flash:"bolt",wifi:"wifi",bluetooth:"bluetooth",home:"home",home_outline:"home",map_marker:"location_on",map_marker_outline:"location_on"},s=e.replace(/_outline$/,"").replace(/_filled$/,"");return n[e]||n[s]||s};var js=Object.defineProperty,Hs=Object.getOwnPropertyDescriptor,U=(i,t,e,n)=>{for(var s=n>1?void 0:n?Hs(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&js(t,e,s),s};let Dt=class extends M{constructor(){super(...arguments),this.device={},this.isAiControlled=!1,this._lpTimer=null,this._lpStartX=0,this._lpStartY=0}render(){var o;const i=this.device.state==="on",t=yt(this.device.icon,"light"),e=((o=this.device.attributes)==null?void 0:o.supported_color_modes)||[],n=W(this.device,i?"deactivate":"activate"),r=!!qe(this.device,"turn_on")&&e.length>0&&!(e.length===1&&e[0]==="onoff");return p`
      <glass-card
        ?state="${i?"on":"off"}"
        ?interactive="${!!(n||r)}"
        @pointerdown="${this._onPointerDown}"
        @pointermove="${this._onPointerMove}"
        @pointerup="${this._onPointerUp}"
        @pointercancel="${this._onPointerCancel}"
        @contextmenu="${a=>a.preventDefault()}"
      >
        ${this.isAiControlled?p`<div class="ai-badge">AI</div>`:""}
        <div class="card-content">
          <div class="top-row">
            <div class="icon-box"
              style="color: ${i?"var(--glass-primary)":"inherit"}; background: ${i?"rgba(107, 170, 255, 0.1)":"rgba(255,255,255,0.05)"};"
            >
              <span>${t}</span>
            </div>
            ${n?p`<glass-toggle
              .checked="${i}"
              @change="${a=>{a.stopPropagation(),j(this,this.device,n)}}"
            ></glass-toggle>`:""}
          </div>

          <div class="bottom-info">
            <div class="name">${this.device.name}</div>
            <div class="info">${i?`${this.device.brightness||0}% 亮度`:"已关闭"}</div>
            ${r?p`<div class="hint">长按调光调色</div>`:""}
          </div>
        </div>
      </glass-card>
    `}_onPointerDown(i){i.button!==void 0&&i.button!==0||(this._lpStartX=i.clientX,this._lpStartY=i.clientY,this._lpTimer=setTimeout(()=>{var t;(t=navigator.vibrate)==null||t.call(navigator,40),this._showDetail()},600))}_onPointerMove(i){if(this._lpTimer===null)return;const t=i.clientX-this._lpStartX,e=i.clientY-this._lpStartY;Math.sqrt(t*t+e*e)>10&&(clearTimeout(this._lpTimer),this._lpTimer=null)}_onPointerUp(){this._lpTimer!==null&&(clearTimeout(this._lpTimer),this._lpTimer=null)}_onPointerCancel(){this._lpTimer!==null&&(clearTimeout(this._lpTimer),this._lpTimer=null)}disconnectedCallback(){super.disconnectedCallback(),this._lpTimer!==null&&(clearTimeout(this._lpTimer),this._lpTimer=null)}_showDetail(){qe(this.device,"turn_on")&&this.dispatchEvent(new CustomEvent("show-detail",{bubbles:!0,composed:!0,detail:{entityId:this.device.id}}))}};Dt.styles=[L,N`
    :host { position: relative; display: block; height: 100%; }
    .ai-badge {
      position: absolute;
      top: 10px; left: 10px;
      background: var(--ai-purple, #B388FF);
      color: white;
      font-size: 7px;
      padding: 1px 4px;
      border-radius: 3px;
      z-index: 2;
      opacity: 0.85;
    }
    .card-content {
      display: flex;
      flex-direction: column;
      height: 100%;
      position: relative;
    }
    .top-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: auto;
    }
    .icon-box {
      width: 40px; height: 40px;
      border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      background: var(--t-input-bg, rgba(255,255,255,0.06));
      font-size: 24px;
      font-family: 'Material Symbols Outlined';
      transition: background 0.3s, color 0.3s;
    }
    .bottom-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 8px;
    }
    .name { font-size: 13px; font-weight: 800; color: var(--t-text, #F0F2F5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .info { font-size: 10px; color: var(--t-text-sec, rgba(240,242,245,0.55)); font-weight: 600; }
    .hint { font-size: 9px; color: var(--t-text-hint, rgba(240,242,245,0.30)); margin-top: 2px; }
  `];U([I({type:Object})],Dt.prototype,"device",2);U([I({type:Boolean})],Dt.prototype,"isAiControlled",2);Dt=U([z("light-card")],Dt);let Ot=class extends M{constructor(){super(...arguments),this.device={},this.isAiControlled=!1}render(){var r;const i=this.device.state!=="off",t=Number((r=this.device.attributes)==null?void 0:r.temperature),e=yt(this.device.icon,"climate"),n=W(this.device,i?"deactivate":"activate"),s=W(this.device,"set_temperature");return p`
      <glass-card ?state="${i?"on":"off"}" interactive>
        ${this.isAiControlled?p`<div class="ai-badge">AI</div>`:""}
        <div class="card-content">
          <div class="top-row">
            <div class="icon-box" 
              style="color: ${i?"var(--glass-primary)":"inherit"};"
              @click="${this._showDetail}"
            >${e}</div>
            ${n?p`<glass-toggle
              .checked="${i}"
              @change="${()=>j(this,this.device,n)}"
            ></glass-toggle>`:""}
          </div>
          
          <div class="bottom-info">
            <div class="name">${this.device.name}</div>
            <div class="state">${this.device.attributes.hvac_action||"空闲"}</div>
          </div>

          <div class="main-control">
            <div class="temp-display">
              <span class="temp-value">${Number.isFinite(t)?t:"—"}</span>
              <span class="temp-unit">°C</span>
            </div>
            ${s&&Number.isFinite(t)?p`<div class="btn-group">
              <div class="btn" @click="${()=>this._adjustTemp(-.5)}">remove</div>
              <div class="btn" @click="${()=>this._adjustTemp(.5)}">add</div>
            </div>`:""}
          </div>
        </div>
      </glass-card>
    `}_adjustTemp(i){var l,d;const t=W(this.device,"set_temperature"),e=Number((l=this.device.attributes)==null?void 0:l.temperature);if(!t||!Number.isFinite(e))return;const n=((d=t.parameters)==null?void 0:d.temperature)||{},s=Number(n.step)||Math.abs(i),r=Number(n.minimum),o=Number(n.maximum),a=e+Math.sign(i)*s,c=Math.min(Number.isFinite(o)?o:a,Math.max(Number.isFinite(r)?r:a,a));j(this,this.device,t,{temperature:c})}_showDetail(){this.dispatchEvent(new CustomEvent("show-detail",{bubbles:!0,composed:!0,detail:{entityId:this.device.id}}))}};Ot.styles=[L,N`
    :host { position: relative; display: block; height: 100%; }
    .ai-badge {
      position: absolute;
      top: 8px; left: 8px;
      background: var(--glass-ai);
      color: white;
      font-size: 7px;
      padding: 1px 4px;
      border-radius: 3px;
      z-index: 2;
    }
    .card-content { display: flex; flex-direction: column; height: 100%; }
    .top-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: auto; }
    .icon-box {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255,255,255,0.05);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Material Symbols Outlined'; font-size: 22px;
    }
    .main-control { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; }
    .temp-display { display: flex; align-items: baseline; gap: 2px; }
    .temp-value { font-size: 28px; font-weight: 800; font-family: 'JetBrains Mono', monospace; color: #fff; }
    .temp-unit { font-size: 12px; opacity: 0.3; }
    .btn-group { display: flex; gap: 6px; }
    .btn {
      width: 36px; height: 36px; border-radius: 10px;
      background: rgba(255,255,255,0.05);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Material Symbols Outlined'; font-size: 18px;
      cursor: pointer;
    }
    .bottom-info { margin-top: 8px; }
    .name { font-size: 13px; font-weight: 800; opacity: 0.9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .state { font-size: 10px; opacity: 0.4; font-weight: 600; }
  `];U([I({type:Object})],Ot.prototype,"device",2);U([I({type:Boolean})],Ot.prototype,"isAiControlled",2);Ot=U([z("climate-card")],Ot);let Mt=class extends M{constructor(){super(...arguments),this.device={},this.isAiControlled=!1}render(){const i=this.device.attributes.current_position||0,t=i>0,e=yt(this.device.icon,"cover"),n=W(this.device,"set_position"),s=W(this.device,"open"),r=W(this.device,"stop"),o=W(this.device,"close");return p`
      <glass-card ?state="${t?"on":"off"}" interactive>
        ${this.isAiControlled?p`<div class="ai-badge">AI</div>`:""}
        <div class="card-content">
          <div class="top-row">
            <div class="icon-box" style="color: ${t?"var(--glass-primary)":"inherit"}">${e}</div>
          </div>

          <div class="bottom-info">
            <div class="name">${this.device.name}</div>
            <div class="state">${t?`打开 ${i}%`:"已关闭"}</div>
          </div>

          <div class="controls">
            ${n?p`<glass-slider
              style="--glass-card-min-height: 0px; margin: 2px 0;"
              .value="${i}"
              @change="${a=>j(this,this.device,n,{position:a.detail})}"
            ></glass-slider>`:""}
            <div class="icon-btn-row">
              ${s?p`<div class="icon-btn" @click="${()=>j(this,this.device,s)}">keyboard_arrow_up</div>`:""}
              ${r?p`<div class="icon-btn" @click="${()=>j(this,this.device,r)}">pause</div>`:""}
              ${o?p`<div class="icon-btn" @click="${()=>j(this,this.device,o)}">keyboard_arrow_down</div>`:""}
            </div>
          </div>
        </div>
      </glass-card>
    `}};Mt.styles=[L,N`
    :host { position: relative; display: block; height: 100%; }
    .ai-badge {
      position: absolute;
      top: 8px; left: 8px;
      background: var(--glass-ai);
      color: white;
      font-size: 7px;
      padding: 1px 4px;
      border-radius: 3px;
      z-index: 2;
    }
    .card-content { display: flex; flex-direction: column; height: 100%; }
    .top-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: auto; }
    .icon-box {
      width: 40px; height: 40px; border-radius: 12px;
      background: rgba(255,255,255,0.05);
      display: flex; align-items: center; justify-content: center;
      font-family: 'Material Symbols Outlined'; font-size: 22px;
    }
    .bottom-info { margin-top: 12px; }
    .name { font-size: 13px; font-weight: 800; opacity: 0.9; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .state { font-size: 10px; opacity: 0.4; font-weight: 600; }
    .controls { display: flex; flex-direction: column; gap: 4px; margin-top: 8px; }
    .icon-btn-row { display: flex; gap: 4px; }
    .icon-btn {
      font-family: 'Material Symbols Outlined';
      font-size: 16px;
      padding: 6px;
      border-radius: 8px;
      background: rgba(255,255,255,0.05);
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      flex: 1;
    }
  `];U([I({type:Object})],Mt.prototype,"device",2);U([I({type:Boolean})],Mt.prototype,"isAiControlled",2);Mt=U([z("cover-card")],Mt);let Vt=class extends M{constructor(){super(...arguments),this.device={}}render(){let i=this.device.state;const t=this.device.attributes||{},e=t.unit_of_measurement||"",n=t.device_class||"",s=yt(this.device.icon,"sensor"),o=(u=>!u||/[\u4e00-\u9fa5]/.test(u)?u:u.replace(/\bPerson Occupancy\b/gi,"人员占用").replace(/\bPerson Count\b/gi,"人数").replace(/\bOccupancy\b/gi,"占用").replace(/\bMotion\b/gi,"移动检测").replace(/\bCam\s+[A-Fa-f0-9]+\b/gi,"摄像头").replace(/\bCamera\b/gi,"摄像头").replace(/\bZone\s+[A-Fa-f0-9]+\b/gi,"区域").trim().replace(/\s+/g," "))(this.device.name),a=String(this.device.id||"").startsWith("binary_sensor.")||Array.isArray(t.options),c=Vs(i,n,a),l=n===""&&!e&&/^\d+$/.test(c),d=c.length>5?"18px":c.length>2?"22px":"28px";return p`
      <glass-card>
        <div class="sensor-box">
          <div class="icon-box">${s}</div>
          <div class="bottom-info">
            <div class="name">${o}</div>
            <div class="value-display">
              <span class="value" style="font-size: ${l?"28px":d}">
                ${l?i:c}
              </span>
              ${l?p`<span class="unit">人</span>`:p`<span class="unit">${e}</span>`}
            </div>
          </div>
        </div>
      </glass-card>
    `}};Vt.styles=[L,N`
    :host { display: block; height: 100%; }
    .sensor-box {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .icon-box {
      width: 40px; height: 40px; border-radius: 12px;
      background: var(--t-input-bg, rgba(255,255,255,0.06));
      display: flex; align-items: center; justify-content: center;
      font-family: 'Material Symbols Outlined'; font-size: 22px;
      color: var(--glass-primary);
      margin-bottom: auto;
      transition: background 0.3s;
    }
    .bottom-info {
      display: flex;
      flex-direction: column;
      gap: 4px;
      margin-top: 12px;
    }
    .value-display {
      display: flex;
      align-items: baseline;
      gap: 2px;
    }
    .value { font-size: 24px; font-weight: 600; font-family: 'HarmonyOS Sans SC', 'Inter', system-ui, sans-serif; color: var(--t-text, #F0F2F5); letter-spacing: -0.5px; }
    .unit { font-size: 12px; color: var(--t-text-hint, rgba(240,242,245,0.30)); font-weight: 600; }
    .name { font-size: 12px; font-weight: 800; color: var(--t-text-sec, rgba(240,242,245,0.55)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  `];U([I({type:Object})],Vt.prototype,"device",2);Vt=U([z("sensor-card")],Vt);const Ne={motion:"有人",occupancy:"有人",presence:"有人",door:"已打开",window:"已打开",opening:"已打开",moisture:"漏水！",smoke:"烟雾！",gas:"燃气！"},Ui={motion:"无人",occupancy:"无人",presence:"无人",door:"已关闭",window:"已关闭",opening:"已关闭"},ji={playing:"播放中",paused:"已暂停",idle:"空闲",unavailable:"不可用",unknown:"未知",home:"在家",not_home:"离家",clear:"清空",detected:"检测到"};function Ws(i){if(!i.includes("T")||!i.includes(":"))return null;const t=new Date(i);if(Number.isNaN(t.getTime()))return null;const e=n=>n.toString().padStart(2,"0");return`${e(t.getMonth()+1)}-${e(t.getDate())} ${e(t.getHours())}:${e(t.getMinutes())}`}function Vs(i,t="",e=!1){const n=i==null?"":String(i).trim();if(!n)return"后端未回流传感器状态";const s=Ws(n);if(s)return s;const r=n.toLowerCase(),o=t.trim().toLowerCase();if(r==="on")return Object.hasOwn(Ne,o)?Ne[o]:"开启";if(r==="off")return Object.hasOwn(Ui,o)?Ui[o]:"正常";if(Object.hasOwn(ji,r))return ji[r];const a=e||o==="enum"||Object.hasOwn(Ne,o),c=/^[\x21-\x7e]+$/.test(n)&&!Number.isFinite(Number(n));return a&&c?"后端未回流传感器状态":n}let Nt=class extends M{constructor(){super(...arguments),this.device={},this.isAiControlled=!1}render(){const i=this.device.state==="on"||this.device.state==="playing"||this.device.state==="open"||this.device.state==="active",t=this.device.id.split(".")[0],e=yt(this.device.icon,t),n=W(this.device,i?"deactivate":"activate"),s=r=>{const o=r.toLowerCase();return{on:"已开启",off:"已关闭",playing:"播放中",paused:"已暂停",idle:"空闲",unavailable:"不可用",unknown:"未知",open:"已打开",closed:"已关闭"}[o]||"后端未回流设备状态"};return p`
      <glass-card ?state="${i?"on":"off"}" ?interactive="${!!n}" @click="${n?this._toggle:void 0}">
        ${this.isAiControlled?p`<div class="ai-badge">AI</div>`:""}
        <div class="content">
          <div class="top-row">
            <div class="icon-box" style="color: ${i?"var(--glass-primary)":"inherit"}">
              ${e}
            </div>
            ${n?p`<glass-toggle .checked="${i}" @change="${this._toggle}"></glass-toggle>`:""}
          </div>
          <div class="bottom-info">
            <div class="name">${this.device.name}</div>
            <div class="state">${s(this.device.state)}</div>
          </div>
        </div>
      </glass-card>
    `}_toggle(i){i&&i.stopPropagation();const t=this.device.state==="on"||this.device.state==="playing"||this.device.state==="open"||this.device.state==="active",e=W(this.device,t?"deactivate":"activate");e&&j(this,this.device,e)}};Nt.styles=[L,N`
    :host { position: relative; display: block; height: 100%; }
    .ai-badge {
      position: absolute;
      top: 8px; left: 8px;
      background: var(--ai-purple, #B388FF);
      color: white;
      font-size: 7px;
      padding: 1px 4px;
      border-radius: 3px;
      z-index: 2;
    }
    .content {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .top-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: auto;
    }
    .icon-box {
      width: 40px; height: 40px; border-radius: 12px;
      background: var(--t-input-bg, rgba(255,255,255,0.06));
      display: flex; align-items: center; justify-content: center;
      font-family: 'Material Symbols Outlined'; font-size: 24px;
      transition: background 0.3s;
    }
    .bottom-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
      margin-top: 12px;
    }
    .name { font-size: 13px; font-weight: 800; color: var(--t-text, #F0F2F5); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .state { font-size: 10px; color: var(--t-text-sec, rgba(240,242,245,0.55)); font-weight: 600; text-transform: uppercase; }
  `];U([I({type:Object})],Nt.prototype,"device",2);U([I({type:Boolean})],Nt.prototype,"isAiControlled",2);Nt=U([z("generic-device-card")],Nt);let _t=class extends M{constructor(){super(...arguments),this.scene={},this.isAiRecommended=!1,this.reason=""}render(){const i=yt(this.scene.icon,"scene");return p`
      <glass-card 
        interactive 
        style="--glass-card-min-height: 56px;"
        state="${this.isAiRecommended?"ai-active":"off"}"
        @click="${this._trigger}"
      >
        ${this.isAiRecommended?p`<div class="ai-badge">AI</div>`:""}
        <div class="scene-box">
          <span class="icon-main" style="color: ${this.isAiRecommended?"var(--glass-ai)":"var(--glass-on-surface)"}">${i}</span>
          <span class="scene-name">${this.scene.name}</span>
        </div>
      </glass-card>
    `}_trigger(){if(this.scene.gatewayTriggerPath){this.dispatchEvent(new CustomEvent("service-call",{bubbles:!0,composed:!0,detail:{domain:"smart_agent",service:"trigger_ai_scene",data:{scene_id:this.scene.id,gateway_path:this.scene.gatewayTriggerPath}}}));return}this.dispatchEvent(new CustomEvent("service-call",{bubbles:!0,composed:!0,detail:{domain:"scene",service:"turn_on",data:{entity_id:this.scene.id}}}))}};_t.styles=[L,N`
    :host { display: block; position: relative; height: 100%; }
    .scene-box {
      height: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 16px;
    }
    .icon-main {
      font-family: 'Material Symbols Outlined';
      font-size: 24px;
      color: var(--t-text, #F0F2F5);
    }
    .scene-name {
      font-size: 12px;
      font-weight: 800;
      color: var(--t-text, #F0F2F5);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
    }

    .ai-badge {
      position: absolute;
      top: 4px; right: 4px;
      font-size: 7px;
      padding: 1px 4px;
      background: var(--ai-purple, #B388FF);
      border-radius: 3px;
      color: white;
      text-transform: uppercase;
      z-index: 2;
    }
  `];U([I({type:Object})],_t.prototype,"scene",2);U([I({type:Boolean})],_t.prototype,"isAiRecommended",2);U([I({type:String})],_t.prototype,"reason",2);_t=U([z("scene-card")],_t);var Gs=Object.defineProperty,Js=Object.getOwnPropertyDescriptor,an=(i,t,e,n)=>{for(var s=n>1?void 0:n?Js(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Gs(t,e,s),s};let Gt=class extends M{constructor(){super(...arguments),this.aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],voiceStatus:"idle",voiceReply:"",lastStt:""}}_statusLabel(i){const e=String(i||"").trim().toLowerCase();return{idle:"待命",thinking:"推理中",executing:"执行中",done:"已完成",error:"异常",unavailable:"不可用",unknown:"未知"}[e]||"后端未回流 AI 状态"}render(){const i=this._statusLabel(this.aiState.status);return p`
      <div class="header">
        <div class="status-indicator">
          <div class="dot ${i==="推理中"||i==="执行中"?"active":""}"></div>
          <span>AI 领航员</span>
        </div>
      </div>

      ${this.aiState.lastCorrection?p`
        <div class="correction-banner">
          <span class="material-symbols-outlined correction-icon">edit_note</span>
          <div class="correction-content">
            ${this.aiState.lastCorrection}
          </div>
        </div>
      `:""}

      <div class="log-container">
        ${this.aiState.actionHistory.length>0?this.aiState.actionHistory.map(e=>p`
              <div class="log-item">${e}</div>
            `):p`
              <div class="empty-state">
                <span class="material-symbols-outlined" aria-hidden="true" style="font-size: 40px;">psychology</span>
                <span>等待指令中...</span>
              </div>
            `}
      </div>

      <div class="footer">
        系统状态：${i}
      </div>
    `}};Gt.styles=[L,N`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      gap: 16px;
    }

    .header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 4px;
    }

    .correction-banner {
      background: rgba(255, 107, 107, 0.1);
      border: 1px solid rgba(255, 107, 107, 0.2);
      border-radius: 12px;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      gap: 10px;
      animation: slideDown 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .correction-icon {
      color: #ff6b6b;
      font-size: 18px;
    }

    .correction-content {
      flex: 1;
      font-size: 10px;
      color: #ff6b6b;
      font-weight: 600;
      line-height: 1.4;
    }

    @keyframes slideDown {
      from { transform: translateY(-10px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .status-indicator {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 14px;
      color: var(--glass-on-surface);
      letter-spacing: 0.5px;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--t-track, rgba(255,255,255,0.2));
      transition: all 0.5s ease;
    }

    .dot.active {
      background: var(--glass-ai);
      box-shadow: 0 0 20px var(--glass-ai), 0 0 40px rgba(179, 136, 255, 0.4);
      animation: pulse 1.5s infinite ease-in-out;
      position: relative;
    }

    .dot.active::after {
      content: '';
      position: absolute;
      top: -4px; left: -4px; right: -4px; bottom: -4px;
      border-radius: 50%;
      border: 2px solid var(--glass-ai);
      animation: ripple 1.5s infinite ease-out;
      opacity: 0;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); filter: brightness(1); }
      50% { transform: scale(1.2); filter: brightness(1.5); }
    }

    @keyframes ripple {
      0% { transform: scale(1); opacity: 0.8; }
      100% { transform: scale(2.5); opacity: 0; }
    }

    .log-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      overflow-y: auto;
      padding-right: 4px;
      scrollbar-width: none;
    }

    .log-container::-webkit-scrollbar {
      display: none;
    }

    .log-item {
      padding: 14px;
      border-radius: 16px;
      background: var(--t-input-bg, rgba(255, 255, 255, 0.04));
      border: 1px solid var(--t-card-border, rgba(255, 255, 255, 0.06));
      font-size: 10px;
      line-height: 1.5;
      color: var(--glass-on-surface-secondary);
      animation: slideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      position: relative;
      word-break: break-all;
      overflow-wrap: break-word;
    }

    .log-item:first-child {
      background: linear-gradient(135deg, rgba(179, 136, 255, 0.1) 0%, rgba(130, 177, 255, 0.05) 100%);
      border: 1px solid rgba(179, 136, 255, 0.2);
      color: var(--glass-on-surface);
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .log-item:first-child::before {
      content: '最新';
      position: absolute;
      top: -6px; right: 12px;
      background: var(--glass-ai);
      color: white;
      font-size: 8px;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 900;
      letter-spacing: 0.5px;
    }

    @keyframes slideIn {
      from { transform: translateX(-10px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      opacity: 0.3;
      font-style: italic;
      gap: 8px;
    }

    .footer {
      font-size: 11px;
      opacity: 0.4;
      text-align: center;
      letter-spacing: 1px;
    }
  `];an([I({type:Object})],Gt.prototype,"aiState",2);Gt=an([z("ai-status-panel")],Gt);function Be(i){return!!i&&typeof i=="object"&&!Array.isArray(i)}function Ks(i){if(!Be(i)||i.ok===!1||typeof i.enabled!="boolean"||!Array.isArray(i.items)||!Array.isArray(i.recent))throw new Error("owner_question_page_invalid");for(const t of[...i.items,...i.recent])if(!Be(t)||!["question_id","decision_id","space_id","prompt","expires_at","status"].every(e=>typeof t[e]=="string")||typeof t.answer_submission_enabled!="boolean"||["suggestion","action_summary","displayed_at","voice_status"].some(e=>t[e]!==void 0&&typeof t[e]!="string")||t.voice_allowed!==void 0&&typeof t.voice_allowed!="boolean"||t.outcome!==void 0&&(!Be(t.outcome)||typeof t.outcome.message!="string"))throw new Error("owner_question_item_invalid");return i}var Ys=Object.defineProperty,Qs=Object.getOwnPropertyDescriptor,V=(i,t,e,n)=>{for(var s=n>1?void 0:n?Qs(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Ys(t,e,s),s};let H=class extends M{constructor(){super(...arguments),this.items=[],this.recent=[],this.busy=!1,this.notice="",this.error="",this.loading=!1,this.posting=!1,this.revision=0,this.submissions=new Map,this.displayed=new Set,this.voiceAttempted=new Set,this.announcing=!1,this.onVisibility=()=>{if(document.visibilityState==="hidden"){clearInterval(this.timer),this.timer=void 0;return}this.timer||(this.timer=setInterval(()=>void this.refresh(),15e3)),this.refresh()},this.onAnswer=()=>{this.refresh(!0)}}connectedCallback(){super.connectedCallback(),this.timer=setInterval(()=>void this.refresh(),15e3),document.addEventListener("visibilitychange",this.onVisibility),window.addEventListener("owner-questions-changed",this.onAnswer)}firstUpdated(){this.refresh()}disconnectedCallback(){var i;super.disconnectedCallback(),this.revision++,this.loading=!1,clearInterval(this.timer),(i=this.observer)==null||i.disconnect(),document.removeEventListener("visibilitychange",this.onVisibility),window.removeEventListener("owner-questions-changed",this.onAnswer)}async refresh(i=!1){var e;if(!this.read||this.posting||(this.loading||this.busy)&&!i||document.visibilityState==="hidden")return;const t=++this.revision;this.loading=!0;try{const n=Ks(await this.read("/api/v1/owner-questions"));if(this.isConnected&&t===this.revision){this.mergeQuestions(n.items,n.recent),this.error="",(e=this.onPendingChanged)==null||e.call(this,this.items.filter(r=>r.voice_allowed).map(r=>r.question_id));const s=this.items.find(r=>r.voice_allowed&&!r.voice_status&&!this.voiceAttempted.has(r.question_id));s&&this.play(s)}}catch{this.isConnected&&t===this.revision&&(this.error="待回答事项暂时无法读取，请稍后重试。")}finally{t===this.revision&&(this.loading=!1)}}submissionPending(i){return["submitting","submission_unknown","processing","unknown"].includes(i.status)}mergeQuestions(i,t){for(const e of[...i,...t])!this.submissions.has(e.question_id)||e.status==="pending"||!this.submissionPending(this.submissions.get(e.question_id))&&this.submissionPending(e)||(this.submissionPending(e)?this.submissions.set(e.question_id,{...e,answer_submission_enabled:!1,voice_allowed:!1}):this.submissions.delete(e.question_id));this.items=i.filter(e=>!this.submissions.has(e.question_id)),this.recent=t.filter(e=>!this.submissions.has(e.question_id));for(const e of this.submissions.values())(this.submissionPending(e)?this.items:this.recent).push(e)}retainSubmission(i,t){var n;const e={...i,status:t,answer_submission_enabled:!1,voice_allowed:!1};this.submissions.set(i.question_id,e),this.items=this.items.map(s=>s.question_id===i.question_id?e:s),(n=this.onPendingChanged)==null||n.call(this,this.items.filter(s=>s.voice_allowed).map(s=>s.question_id))}updated(){var i;(i=this.observer)==null||i.disconnect(),this.observer=new IntersectionObserver(t=>{if(document.visibilityState!=="hidden")for(const e of t){const n=e.target.dataset.question;!e.isIntersecting||!n||this.displayed.has(n)||(this.displayed.add(n),this.send(`/api/v1/owner-questions/${encodeURIComponent(n)}/displayed`,{}).catch(()=>this.displayed.delete(n)))}}),this.renderRoot.querySelectorAll("[data-question]").forEach(t=>this.observer.observe(t))}async play(i,t=!1){if(!this.announce||this.announcing||this.busy||Date.parse(i.expires_at)<=Date.now())return;const e=i.question_id;this.voiceAttempted.add(e),this.announcing=!0;try{await this.announce(e,t)||(setTimeout(()=>this.voiceAttempted.delete(e),14e3),t&&(this.notice="语音正在使用中，请稍后播放问题。"))}catch(n){this.notice=n instanceof Error?n.message:"播放失败，请点击播放问题重试。"}finally{this.announcing=!1}}async answer(i,t){if(!(this.busy||this.submissions.has(i.question_id)||!this.items.some(e=>e.question_id===i.question_id&&e.answer_submission_enabled))){this.busy=!0,this.posting=!0,this.revision++,this.loading=!1,this.retainSubmission(i,"submitting"),this.notice="";try{const e=await this.send(`/api/v1/decision-log/${encodeURIComponent(i.decision_id)}/proactive-response`,{delivery_kind:"owner_question.v1",question_id:i.question_id,choice:t});if(!e||typeof e.status!="string"||!e.status||e.status==="pending")throw new Error("answer_receipt_invalid");this.submissions.set(i.question_id,{...i,status:e.status,answer_submission_enabled:!1,voice_allowed:!1,outcome:e}),this.mergeQuestions(this.items.filter(n=>n.question_id!==i.question_id),this.recent.filter(n=>n.question_id!==i.question_id)),this.notice=e.message||"回答已保存。"}catch{console.warn("[OwnerQuestions] 未收到回答确认，保留原问题等待查询"),this.retainSubmission(i,"submission_unknown"),this.notice="尚未收到确定结果，正在刷新记录；不会自动重发执行请求。"}finally{this.posting=!1,await this.refresh(!0),this.busy=!1}}}result(i){var t;return["submission_unknown","unknown"].includes(i.status)?"回答提交结果未知，正在核对原问题；不会自动重复提交。":i.status==="submitting"?"正在提交回答，请稍候。":i.status==="expired"?"建议已过期，未执行。":i.status==="processing"?"回答已保存，正在核对执行结果；请勿重复操作。":((t=i.outcome)==null?void 0:t.message)||"本次建议已结束。"}render(){return!this.items.length&&!this.recent.length&&!this.notice&&!this.error?p``:p`<section aria-label="待我回答"><h2>待我回答${this.items.length?` · ${this.items.length}`:""}</h2>
      ${this.error?p`<p role="alert">${this.error} <button @click=${()=>this.refresh()}>重试</button></p>`:""}
      ${this.notice?p`<p role="status">${this.notice}</p>`:""}
      ${this.items.map(i=>p`<article data-question=${i.question_id}><p>${i.prompt}</p><p>${i.action_summary||""}</p><small>只处理这一次，不修改长期习惯。</small>
        ${i.voice_allowed&&this.announce?p`<button ?disabled=${this.announcing||this.busy} @click=${()=>this.play(i,!0)}>播放问题</button><small>播报后可直接说“同意”“暂时不要”或“不用了”。</small>`:""}
        ${i.answer_submission_enabled&&Date.parse(i.expires_at)>Date.now()?p`<div class="choices">${[["approve_once","同意"],["not_now","暂时不要"],["reject_suggestion","不用了"]].map(([t,e])=>p`<button ?disabled=${this.busy} @click=${()=>this.answer(i,t)}>${e}</button>`)}</div>`:p`<p role="status">${this.result(i)}</p>`}
      </article>`)}
      ${this.recent.length?p`<details><summary>最近的回答与结果</summary>${this.recent.map(i=>p`<p>${i.prompt}<br><small>${this.result(i)}</small></p>`)}</details>`:""}
    </section>`}};H.styles=N`
    :host { display: block; margin: 0 24px; color: var(--t-text-main); }
    section { background: var(--t-input-bg); border: 1px solid var(--t-input-border); border-radius: 16px; padding: 16px; }
    h2 { margin: 0 0 12px; font-size: 18px; } article { padding: 12px 0; }
    p { margin: 8px 0; line-height: 1.5; } small, summary { color: var(--t-text-sec); }
    .choices { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
    button { min-height:44px; border-radius:12px; border:1px solid var(--t-input-border); background:var(--t-input-bg); color:inherit; padding:10px 18px; cursor:pointer; }
    button:first-child { color:var(--ai-purple); } button:disabled { opacity:.5; cursor:wait; }
    summary { cursor:pointer; padding-top:12px; } [role=alert] { color:var(--t-text-sec); }
  `;V([I({attribute:!1})],H.prototype,"read",2);V([I({attribute:!1})],H.prototype,"send",2);V([I({attribute:!1})],H.prototype,"announce",2);V([I({attribute:!1})],H.prototype,"onPendingChanged",2);V([P()],H.prototype,"items",2);V([P()],H.prototype,"recent",2);V([P()],H.prototype,"busy",2);V([P()],H.prototype,"notice",2);V([P()],H.prototype,"error",2);V([P()],H.prototype,"announcing",2);H=V([z("owner-questions")],H);var Xs=Object.defineProperty,Zs=Object.getOwnPropertyDescriptor,Lt=(i,t,e,n)=>{for(var s=n>1?void 0:n?Zs(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Xs(t,e,s),s};let st=class extends M{constructor(){super(...arguments),this.isRecording=!1,this.status="idle",this.text="点击开始语音指令",this.waveData=new Array(20).fill(0)}_stageMeta(){const i=String(this.status||"idle").toLowerCase();return this.isRecording||i==="stt"||i==="listening"?{stage:"listening",label:"聆听中",icon:"stop"}:i==="intent"||i==="processing"||i==="thinking"?{stage:"thinking",label:"理解中",icon:"sync"}:i==="tts"||i==="playing"||i==="done"||i==="speaking"?{stage:"speaking",label:"播报中",icon:"graphic_eq"}:i==="error"?{stage:"error",label:"异常",icon:"error"}:{stage:"idle",label:"待命",icon:"mic"}}render(){const i=this._stageMeta(),t=i.stage!=="idle";return p`
      <div
        class="bar-content voice-stage-${i.stage}"
        data-voice-stage="${i.stage}"
        aria-label="语音状态：${i.label}"
        @click="${this._handleClick}"
      >
        <div class="wave-container">
          ${this.isRecording?this.waveData.map(e=>p`
              <div class="wave-bar" style="height:${Math.max(4,e*40)}px"></div>
            `):p`
              <div class="wave-bar ${t?"static":""}" style="height:${t?"8px":"6px"}; animation-delay: 0s"></div>
              <div class="wave-bar ${t?"static":""}" style="height:${t?"18px":"10px"}; animation-delay: -0.2s"></div>
              <div class="wave-bar ${t?"static":""}" style="height:${t?"12px":"6px"}; animation-delay: -0.4s"></div>
              <div class="wave-bar ${t?"static":""}" style="height:${t?"24px":"12px"}; animation-delay: -0.1s"></div>
            `}
        </div>

        <span class="stage-pill">${i.label}</span>

        <span class="voice-text ${this.isRecording?"recording":""}">
          ${this.text}
        </span>

        <div class="mic-button ${this.isRecording?"recording":""} ${i.stage==="thinking"?"processing":""} ${i.stage==="speaking"?"speaking":""} ${i.stage==="error"?"error":""}">
          <span class="icon">${i.icon}</span>
        </div>
      </div>
    `}_handleClick(){this.dispatchEvent(new CustomEvent("toggle-voice",{bubbles:!0,composed:!0}))}};st.styles=[L,N`
    :host {
      display: block;
      height: 100%;
      width: 100%;
      cursor: pointer;
    }

    .bar-content {
      display: flex;
      align-items: center;
      gap: 20px;
      height: 100%;
      padding: 0 24px;
    }

    .wave-container {
      display: flex;
      align-items: center;
      gap: 4px;
      min-width: 80px;
      height: 40px;
    }

    .wave-bar {
      width: 3px;
      background: var(--glass-info);
      border-radius: 3px;
      transition: height 0.1s ease-out;
    }

    .wave-bar.static {
      animation: wave 1s infinite alternate;
    }

    @keyframes wave {
      from { height: 8px; }
      to { height: 24px; }
    }

    .voice-text {
      font-size: 18px;
      font-weight: 500;
      color: var(--glass-on-surface);
      transition: opacity 0.3s;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .voice-text.recording {
      color: var(--glass-info);
    }

    .stage-pill {
      flex-shrink: 0;
      min-width: 58px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: var(--glass-on-surface-secondary);
      font-size: 12px;
      font-weight: 800;
      text-align: center;
      line-height: 1;
      white-space: nowrap;
    }

    .bar-content.voice-stage-listening .stage-pill {
      color: var(--glass-info);
      background: rgba(122, 184, 255, 0.12);
      border-color: rgba(122, 184, 255, 0.28);
    }

    .bar-content.voice-stage-thinking .stage-pill,
    .bar-content.voice-stage-speaking .stage-pill {
      color: var(--glass-ai);
      background: rgba(179, 136, 255, 0.12);
      border-color: rgba(179, 136, 255, 0.26);
    }

    .bar-content.voice-stage-error .stage-pill {
      color: var(--glass-error);
      background: rgba(248, 81, 73, 0.12);
      border-color: rgba(248, 81, 73, 0.26);
    }

    .mic-button {
      margin-left: auto;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--glass-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 15px var(--glass-primary-glow);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .mic-button.recording {
      background: var(--glass-error);
      box-shadow: 0 0 20px var(--glass-error-glow);
      transform: scale(1.1);
    }

    .mic-button.processing {
      background: var(--ai-purple);
      animation: pulse 1.5s infinite;
    }

    .mic-button.speaking {
      background: var(--ai-cyan);
      box-shadow: 0 0 16px rgba(0, 229, 255, 0.35);
    }

    .mic-button.error {
      background: var(--glass-error);
      box-shadow: 0 0 20px var(--glass-error-glow);
    }

    @keyframes pulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(179, 136, 255, 0.4); }
      70% { transform: scale(1.05); box-shadow: 0 0 0 15px rgba(179, 136, 255, 0); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(179, 136, 255, 0); }
    }

    .icon {
      font-family: 'Material Symbols Outlined';
      color: white;
      font-size: 24px;
    }
  `];Lt([I({type:Boolean})],st.prototype,"isRecording",2);Lt([I({type:String})],st.prototype,"status",2);Lt([I({type:String})],st.prototype,"text",2);Lt([I({type:Array})],st.prototype,"waveData",2);st=Lt([z("voice-bar")],st);var tr=Object.defineProperty,er=Object.getOwnPropertyDescriptor,cn=(i,t,e,n)=>{for(var s=n>1?void 0:n?er(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&tr(t,e,s),s};let Jt=class extends M{constructor(){super(...arguments),this._time=new Date,this._timer=null,this._onVisibilityChange=()=>{if(document.visibilityState==="hidden"){this._clearTimer();return}this._time=new Date,this._scheduleNextMinute()}}_clearTimer(){this._timer!==null&&(clearTimeout(this._timer),this._timer=null)}_scheduleNextMinute(){if(this._clearTimer(),typeof document<"u"&&document.visibilityState==="hidden")return;const i=new Date,t=Math.max(1e3,(60-i.getSeconds())*1e3-i.getMilliseconds()+50);this._timer=setTimeout(()=>{this._time=new Date,this._scheduleNextMinute()},t)}connectedCallback(){super.connectedCallback(),this._time=new Date,this._scheduleNextMinute(),document.addEventListener("visibilitychange",this._onVisibilityChange)}disconnectedCallback(){super.disconnectedCallback(),this._clearTimer(),document.removeEventListener("visibilitychange",this._onVisibilityChange)}render(){const i=this._time.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1}),t=this._time.toLocaleDateString("zh-CN",{month:"long",day:"numeric"}),e=this._time.toLocaleDateString("zh-CN",{weekday:"long"});return p`
      <div class="time">${i}</div>
      <div class="info-box">
        <div class="date">${t}</div>
        <div class="weekday">${e}</div>
      </div>
    `}};Jt.styles=[L,N`
    :host {
      display: flex;
      align-items: center;
      gap: 20px;
      padding: 12px 20px;
    }

    .time {
      font-size: 42px;
      font-weight: 900;
      font-family: 'JetBrains Mono', monospace;
      color: var(--glass-on-surface);
      line-height: 1;
      letter-spacing: -1.5px;
    }

    .info-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .date {
      font-size: 13px;
      color: var(--glass-on-surface-secondary);
      font-weight: 700;
      opacity: 0.9;
      white-space: nowrap;
    }

    .weekday {
      display: inline-block;
      padding: 2px 10px;
      background: color-mix(in srgb, var(--ai-purple, #B388FF) 12%, transparent);
      border: 1px solid color-mix(in srgb, var(--ai-purple, #B388FF) 24%, transparent);
      border-radius: 8px;
      font-size: 10px;
      color: var(--ai-purple, #B388FF);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      width: fit-content;
    }
  `];cn([P()],Jt.prototype,"_time",2);Jt=cn([z("clock-widget")],Jt);var ir=Object.defineProperty,nr=Object.getOwnPropertyDescriptor,ie=(i,t,e,n)=>{for(var s=n>1?void 0:n?nr(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&ir(t,e,s),s};let bt=class extends M{constructor(){super(...arguments),this.condition="",this.temperature=null,this.icon=""}render(){return!this.condition.trim()||this.temperature===null||!Number.isFinite(this.temperature)?p`<div class="info"><div class="desc">天气数据未接入</div></div>`:p`
      <div class="icon">${this.icon}</div>
      <div class="info">
        <div class="temp">${this.temperature}°C</div>
        <div class="desc">${this.condition}</div>
      </div>
    `}};bt.styles=[L,N`
    :host {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 0 12px;
    }

    .icon {
      font-family: 'Material Symbols Outlined';
      font-size: 32px;
      color: #FFD54F;
      filter: drop-shadow(0 0 8px rgba(255, 213, 79, 0.4));
    }

    .info {
      display: flex;
      flex-direction: column;
    }

    .temp {
      font-size: 20px;
      font-weight: 700;
      color: var(--t-text, var(--glass-on-surface, #F0F2F5));
      line-height: 1;
    }

    .desc {
      font-size: 12px;
      color: var(--t-text-sec, var(--glass-on-surface-secondary, rgba(240,242,245,0.55)));
      margin-top: 2px;
    }
  `];ie([I({type:String})],bt.prototype,"condition",2);ie([I({type:Number})],bt.prototype,"temperature",2);ie([I({type:String})],bt.prototype,"icon",2);bt=ie([z("weather-widget")],bt);var sr=Object.defineProperty,rr=Object.getOwnPropertyDescriptor,ln=(i,t,e,n)=>{for(var s=n>1?void 0:n?rr(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&sr(t,e,s),s};let Kt=class extends M{constructor(){super(...arguments),this.stats=[]}render(){if(!this.stats||this.stats.length===0)return p`
        <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; opacity:0.3; gap:12px;">
          <span class="material-icon" data-icon="analytics" aria-hidden="true" style="font-size:40px;"></span>
          <span>暂无能耗数据</span>
        </div>
      `;if(this.stats.some(e=>typeof e.reading=="number"))return p`<div class="chart-container">${this.stats.slice(0,8).map(e=>p`
        <div class="energy-row"><div class="row-header">
          <span class="device-name">${e.name||e.entity_id}</span>
          <span class="time-val">${e.reading} ${e.unit}</span>
        </div></div>`)}</div><div class="legend">表计当前读数；开启时长与空房浪费统计暂未接入</div>`;const i=this.stats.slice(0,8),t=Math.max(...i.map(e=>e.on_minutes),1);return p`
      <div class="chart-container">
        ${i.map(e=>{const n=e.on_minutes/t*100,s=e.on_minutes>0?e.waste_minutes/e.on_minutes*100:0,r=e.entity_id.split(".").pop().replace(/_/g," ");return p`
            <div class="energy-row">
              <div class="row-header">
                <span class="device-name">${r}</span>
                <span class="time-val">${this._formatTime(e.on_minutes)} / 浪费 ${this._formatTime(e.waste_minutes)}</span>
              </div>
              <div class="progress-track">
                <div class="progress-on" style="width: ${n}%">
                  <div class="progress-waste" style="width: ${s}%"></div>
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
    `}_formatTime(i){if(!i)return"0分钟";const t=Math.floor(i/60),e=Math.floor(i%60);return t>0?`${t}小时${e}分钟`:`${e}分钟`}};Kt.styles=[L,N`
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
  `];ln([I({type:Array})],Kt.prototype,"stats",2);Kt=ln([z("energy-chart")],Kt);var or=Object.defineProperty,ar=Object.getOwnPropertyDescriptor,dn=(i,t,e,n)=>{for(var s=n>1?void 0:n?ar(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&or(t,e,s),s};let Yt=class extends M{constructor(){super(...arguments),this.events=[]}_labelText(i){const e=String(i||"").trim().toLowerCase();return{person:"人员",car:"车辆",dog:"宠物",cat:"宠物",package:"包裹",face:"人脸"}[e]||"未分类视觉目标"}render(){return!this.events||this.events.length===0?p`
        <div class="empty-state">
          <span class="material-icon" data-icon="videocam_off" aria-hidden="true" style="font-size: 32px;"></span>
          <span>近期无视觉检测事件</span>
        </div>
      `:p`
      <div class="events-container">
        ${this.events.map((i,t)=>{var e;return p`
          <div class="event-card">
            <div class="thumbnail">
              ${i.thumbnail?p`<img src="${i.thumbnail}" alt="视觉事件截图">`:p`<span class="material-icon" data-icon="person" aria-hidden="true" style="opacity: 0.3;"></span>`}
            </div>
            <div class="event-info">
              <div class="camera-name">
                ${t===0?p`<span class="live-dot"></span>`:""}
                ${i.camera}
              </div>
              <div class="event-detail">
                ${i.type==="end"?"离开":"检测到"} ${this._labelText(i.label)} ${(e=i.current_zones)!=null&&e.length?`区域 ${i.current_zones.join(", ")}`:""}
              </div>
              <div class="score-badge">${Math.round(i.score*100)}% 置信度</div>
            </div>
          </div>
        `})}
      </div>
    `}};Yt.styles=[L,N`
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
  `];dn([I({type:Array})],Yt.prototype,"events",2);Yt=dn([z("frigate-events-panel")],Yt);var cr=Object.defineProperty,lr=Object.getOwnPropertyDescriptor,ne=(i,t,e,n)=>{for(var s=n>1?void 0:n?lr(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&cr(t,e,s),s};let Qt=class extends M{constructor(){super(...arguments),this.device={}}render(){const i=this.device.attributes||{},t=qe(this.device,"turn_on"),e=(t==null?void 0:t.parameters)||{},n=Number(this.device.brightness),s=i.color_temp_kelvin||(i.color_temp?Math.round(1e6/i.color_temp):null),r=e.color_temp_kelvin||{},o=Number(r.minimum),a=Number(r.maximum),c=Number(s),l=Math.min(100,Math.max(0,Math.round((c-o)/(a-o)*100))),d=i.supported_color_modes||[],u=!!(t&&e.brightness_pct&&Number.isFinite(n)),h=!!(t&&e.color_temp_kelvin&&d.includes("color_temp")&&Number.isFinite(c)&&Number.isFinite(o)&&Number.isFinite(a)&&a>o),f=!!(t&&e.rgb_color&&d.some(g=>["hs","rgb","xy","rgbw","rgbww"].includes(g))),m=[{name:"暖光",color:"#FFB347",k:2700},{name:"自然",color:"#FFE0B2",k:3500},{name:"阅读",color:"#FFF5DC",k:4e3},{name:"冷白",color:"#E8F4FD",k:5e3},{name:"日光",color:"#E3F2FD",k:6e3}].filter(g=>g.k>=o&&g.k<=a);return p`
      <div class="container">
        <!-- 亮度调节 -->
        ${u?p`<div class="section">
          <div class="value-display">
            <div class="label">亮度调节</div>
            <div class="value">${n}<span class="unit">%</span></div>
          </div>
          <glass-slider
            .value="${n}"
            @change="${g=>j(this,this.device,t,{brightness_pct:g.detail})}"
          ></glass-slider>
        </div>`:""}

        <!-- 色温调节（仅支持色温的灯显示） -->
        ${h?p`
          <div class="section">
            <div class="value-display">
              <div class="label">色温调节</div>
              <div class="value">${c}<span class="unit">K</span></div>
            </div>
            <glass-slider
              style="--glass-primary: #ffb347; --glass-primary-glow: rgba(255,179,71,0.3);"
              .value="${l}"
              @change="${g=>{const R=Math.round(o+g.detail/100*(a-o));j(this,this.device,t,{color_temp_kelvin:R})}}"
            ></glass-slider>
            <!-- 色温预设快捷按钮 -->
            ${m.length>0?p`
              <div class="color-presets">
                ${m.map(g=>p`
                  <div
                    class="color-dot ${c===g.k?"active":""}"
                    style="background: ${g.color}; color: ${g.color};"
                    title="${g.name} ${g.k}K"
                    @click="${()=>j(this,this.device,t,{color_temp_kelvin:g.k})}"
                  ></div>
                `)}
              </div>
            `:""}
          </div>
        `:""}

        <!-- RGB 颜色预设（仅支持彩色的灯显示） -->
        ${f?p`
          <div class="section">
            <div class="label">颜色预设</div>
            <div class="color-presets">
              ${[{color:"#FF8A80",rgb:[255,138,128]},{color:"#B388FF",rgb:[179,136,255]},{color:"#80D8FF",rgb:[128,216,255]},{color:"#CCFF90",rgb:[204,255,144]},{color:"#FFD180",rgb:[255,209,128]}].map(g=>p`
                <div
                  class="color-dot"
                  style="background: ${g.color}; color: ${g.color};"
                  @click="${()=>j(this,this.device,t,{rgb_color:g.rgb})}"
                ></div>
              `)}
            </div>
          </div>
        `:""}
      </div>
    `}};Qt.styles=[L,N`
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
  `];ne([I({type:Object})],Qt.prototype,"device",2);Qt=ne([z("light-detail-panel")],Qt);let Xt=class extends M{constructor(){super(...arguments),this.device={}}render(){const i=this.device.state,t=W(this.device,"set_mode"),e=(t==null?void 0:t.modes)||[],n={cool:"制冷",heat:"制热",dry:"除湿",fan_only:"送风",auto:"自动",off:"关闭"},s={cool:"ac_unit",heat:"wb_sunny",dry:"water_drop",fan_only:"air",auto:"autorenew",off:"power_settings_new"};return p`
      <div class="container">
        <div class="section">
          <div class="label">运行模式</div>
          <div class="mode-grid">
            ${e.map(r=>p`
              <div class="mode-btn ${i===r?"active":""}" @click="${()=>t&&j(this,this.device,t,{hvac_mode:r})}">
                <span class="icon-main material-symbols-outlined">${s[r]||"tune"}</span>
                <span class="mode-name">${n[r]||r}</span>
              </div>
            `)}
          </div>
        </div>
      </div>
    `}};Xt.styles=[L,N`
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
  `];ne([I({type:Object})],Xt.prototype,"device",2);Xt=ne([z("climate-detail-panel")],Xt);const Hi=1024,Wi=2048,kt=16e3,dr=12e3,ur=`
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
`,hr=`
class VadEnergyProcessor extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const opts = (options && options.processorOptions) || {};
    this._chunkSize = opts.chunkSize || 2048;
    this._buffer = new Float32Array(this._chunkSize);
    this._cursor = 0;
  }
  process(inputs) {
    const channel = inputs[0] && inputs[0][0];
    if (!channel) return true;
    for (let i = 0; i < channel.length; i++) {
      this._buffer[this._cursor++] = channel[i];
      if (this._cursor >= this._chunkSize) {
        let sumSq = 0;
        for (let j = 0; j < this._buffer.length; j++) sumSq += this._buffer[j] * this._buffer[j];
        const rms = Math.sqrt(sumSq / this._buffer.length);
        this.port.postMessage({ type: "energy", rms: rms });
        this._buffer = new Float32Array(this._chunkSize);
        this._cursor = 0;
      }
    }
    return true;
  }
}
registerProcessor("vad-energy-processor", VadEnergyProcessor);
`;let ze=null,Le=null;function un(i,t){if(t==="pcm"&&ze)return ze;if(t==="vad"&&Le)return Le;const e=new Blob([i],{type:"application/javascript"}),n=URL.createObjectURL(e);return t==="pcm"?ze=n:Le=n,n}class pr{constructor(t={},e={}){this._audioCtx=null,this._mediaStream=null,this._inputNode=null,this._workletNode=null,this._legacyProcessor=null,this._isRunning=!1,this._runId=0,this._audioElem=null,this._audioElemHandlers={},this._vadSilenceCount=0,this._hasSpeechStarted=!1,this._stage="idle",this.VAD_SILENCE_THRESHOLD=.015,this.VAD_SILENCE_FRAMES=35,this._sessionId=null,this._sessionWs=null,this._eventsWs=null,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._intentTimeoutTimer=null,this._questionTimer=null,this._announcementPlayed=!1,this._onSessionWsError=()=>{var n,s;this._closingByClient||((s=(n=this._cb).onError)==null||s.call(n,"Gateway 语音通道异常中断"),this._emit("error","Gateway 语音通道异常中断"),this._cleanup())},this._onEventsWsError=()=>{var n,s;this._closingByClient||((s=(n=this._cb).onError)==null||s.call(n,"Gateway 语音事件通道异常中断"),this._emit("error","Gateway 语音事件通道异常中断"),this._cleanup())},this._onGatewaySocketClosed=()=>{var n,s;!this._closingByClient&&this._isRunning&&((s=(n=this._cb).onError)==null||s.call(n,"语音会话已断开"),this._emit("error","语音会话已断开"),this._cleanup())},this._onEventsSocketMessage=n=>{var o,a,c,l,d,u,h,f,m;if(n.data instanceof ArrayBuffer||n.data instanceof Blob)return;let s;try{s=typeof n.data=="string"?JSON.parse(n.data):n.data}catch{return}const r=this._mapIncomingVoiceEvent(s);if(r){if(r.type==="stt_result"){const g=r.text||"";g&&((a=(o=this._cb).onSttResult)==null||a.call(o,g));return}if(r.type==="intent_result"){if(r.owner_question_id){const R=Date.parse(r.owner_question_answer_expires_at||"");this._question=r.owner_question_continue&&!r.owner_question_answered&&R>Date.now()?{id:r.owner_question_id,phase:"answer",expiresAt:Math.min(((c=this._question)==null?void 0:c.expiresAt)??R,R),retryAfterReply:!0}:void 0}r.owner_question_answered&&r.owner_question_id&&((d=(l=this._cb).onOwnerQuestionAnswered)==null||d.call(l,r.owner_question_id));const g=r.reply||"";g&&((h=(u=this._cb).onReply)==null||h.call(u,g)),this._clearIntentTimeout(),this._emit("tts");return}if(r.type==="tts_url"){const g=r.url||"";if(g){const R=this._resolveMediaUrl(g);this._playTts(R)}this._clearIntentTimeout(),this._emit("playing");return}if(r.type==="done"){if(this._doneReceived=!0,this._clearIntentTimeout(),this._audioElem)return;this._finishReply();return}if(r.type==="error"){const g=r.message||"语音管道错误";(m=(f=this._cb).onError)==null||m.call(f,g),this._emit("error",g),this._cleanup()}}},this._options=t,this._cb=e,this._enableLegacyVoiceEventCompat=t.enableLegacyVoiceEventCompat===!0,this._intentTimeoutMs=t.intentTimeoutMs??dr}get isRunning(){return this._isRunning}async start(t){var n,s,r,o,a,c;if(this._isRunning||!t&&((n=this._question)==null?void 0:n.phase)==="announce")return;t??(t=this._currentQuestionId()),t&&(((s=this._question)==null?void 0:s.id)!==t&&(this._question={id:t,phase:"answer"}),this._question.phase="answer",this._question.retryAfterReply=!1),this._answerQuestionId=t;const e=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._vadSilenceCount=0,this._hasSpeechStarted=!1,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._emit("starting");try{const l=this._resolveGatewayBaseUrl(),d=this._resolveScreenToken();if(!d)throw new Error("未检测到 Gateway 会话令牌，请先登录 Gateway");const u=await this._createVoiceSession(l,d,t?{owner_question_id:t,owner_question_mode:"answer"}:{});if(!this._currentRun(e))return;if(t&&((r=this._question)==null?void 0:r.id)===t){const m=Date.parse(u.answer_expires_at||"");Number.isFinite(m)&&(this._question.expiresAt=Math.min(this._question.expiresAt??m,m))}if(this._sessionId=u.session_id||u.sessionId||null,!this._sessionId&&!u.ws_url&&!u.wsUrl)throw new Error("Gateway 未返回 voice session 标识");if(await this._openGatewaySockets(l,u,e),!this._currentRun(e))return;const h=await navigator.mediaDevices.getUserMedia({audio:{sampleRate:kt,channelCount:1,echoCancellation:!0,noiseSuppression:!0}});if(!this._currentRun(e)){h.getTracks().forEach(m=>m.stop());return}this._mediaStream=h,this._emit("stt"),this._audioCtx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:kt}),this._inputNode=this._audioCtx.createMediaStreamSource(this._mediaStream);const f=await this._tryAttachWorklet(this._audioCtx,this._inputNode,e);if(!this._currentRun(e))return;f||this._attachLegacyProcessor(this._audioCtx,this._inputNode),t&&(this._questionTimer=setTimeout(()=>{this._currentRun(e)&&this._stage==="stt"&&(this._question=void 0,this._cleanup(),this._emit("idle"))},Math.min(3e4,Math.max(0,(((o=this._question)==null?void 0:o.expiresAt)??Date.now()+3e4)-Date.now()))))}catch(l){if(!this._currentRun(e))return;[400,401,403,404,409,422].includes(l==null?void 0:l.status)&&(this._question=void 0);const d=this._normalizeError(l);(c=(a=this._cb).onError)==null||c.call(a,d),this._emit("error",d),this._cleanup()}}async announce(t,e=!1){var r,o,a,c;if(this._isRunning)return{played:!1,sessionId:""};this._question={id:t,phase:"announce"};const n=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._closingByClient=!1,this._recordingCommitted=!1,this._doneReceived=!1,this._announcementPlayed=!1;const s=new Promise(l=>{this._announcementDone=l});this._emit("starting"),this._questionTimer=setTimeout(()=>{var l,d;this._currentRun(n)&&((d=(l=this._cb).onError)==null||d.call(l,"问题播放超时，请点击播放问题重试。"),this._emit("error"),this._cleanup())},6e4);try{const l=this._resolveGatewayBaseUrl(),d=await this._createVoiceSession(l,this._resolveScreenToken(),{owner_question_id:t,owner_question_mode:"announce",repeat:e});if(!this._currentRun(n))return s;this._sessionId=d.session_id||d.sessionId||null,(o=(r=this._cb).onReply)==null||o.call(r,d.prompt||"正在播放问题…"),await this._openGatewaySockets(l,d,n)}catch(l){if(!this._currentRun(n))return s;const d=this._normalizeError(l);(c=(a=this._cb).onError)==null||c.call(a,d),this._emit("error",d),this._cleanup()}return s}async askOwnerQuestion(t,e,n){if(this._isRunning)return!1;const s=this.announce(t,e),r=this._question,o=await s;if(!r||this._question!==r)return o.sessionId&&n(o).catch(()=>{console.warn("[Voice] Stopped question delivery receipt unavailable")}),!0;const a=++this._runId;this._abort=new AbortController,this._isRunning=!0,this._emit("starting","正在准备回答…");try{if(o.sessionId&&await n(o,this._abort.signal),!this._currentRun(a)||this._question!==r)return!0;if(!o.played)throw new Error("问题未播放完成，请点击播放问题重试，或使用按钮回答。");return r.phase="answer",this._cleanup(),this.start(),!0}catch(c){if(!this._currentRun(a))return!0;throw this._question=void 0,this._cleanup(),this._emit("error",this._normalizeError(c)),c}}stop(){if(this._question=void 0,!!this._isRunning){if(this._stage!=="stt"){this._emit("idle"),this._cleanup();return}this._stopRecording()}}retainOwnerQuestions(t){this._question&&!t.includes(this._question.id)&&(this._question=void 0,this._cleanup(),this._emit("idle"))}_currentQuestionId(){var t,e;return((t=this._question)==null?void 0:t.expiresAt)!==void 0&&this._question.expiresAt<=Date.now()&&(this._question=void 0),((e=this._question)==null?void 0:e.phase)==="answer"?this._question.id:void 0}_currentRun(t){return this._isRunning&&this._runId===t}async _tryAttachWorklet(t,e,n=this._runId){if(!t.audioWorklet)return!1;try{const s=un(ur,"pcm");if(await t.audioWorklet.addModule(s),!this._currentRun(n))return!1;const r=new AudioWorkletNode(t,"pcm-capture-processor",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],processorOptions:{chunkSize:Hi,waveBins:20}});return r.port.onmessage=o=>{this._currentRun(n)&&this._onAudioFrame(o.data)},e.connect(r),this._workletNode=r,!0}catch(s){return console.warn("[VoicePipeline] AudioWorklet 不可用，回退 ScriptProcessor:",s),!1}}_attachLegacyProcessor(t,e){const n=this._runId,s=t.createScriptProcessor(Hi,1,1);s.onaudioprocess=r=>{if(!this._currentRun(n))return;const o=r.inputBuffer.getChannelData(0);let a=0;for(let h=0;h<o.length;h++)a+=o[h]*o[h];const c=Math.sqrt(a/o.length),l=[],d=Math.floor(o.length/20)||1;for(let h=0;h<20;h++)l.push(Math.abs(o[h*d]||0));const u=new Int16Array(o.length);for(let h=0;h<o.length;h++){const f=Math.max(-1,Math.min(1,o[h]));u[h]=f<0?f*32768:f*32767}this._onAudioFrame({type:"frame",rms:c,wave:l,pcm16:u.buffer})},e.connect(s),s.connect(t.destination),this._legacyProcessor=s}_onAudioFrame(t){var e;if(this._isRunning&&(t==null?void 0:t.type)==="frame"){if(this._cb.onWaveData&&Array.isArray(t.wave)&&this._cb.onWaveData(t.wave),t.rms>=this.VAD_SILENCE_THRESHOLD)this._hasSpeechStarted=!0,this._vadSilenceCount=0;else if(this._hasSpeechStarted){if(this._vadSilenceCount++,this._vadSilenceCount>this.VAD_SILENCE_FRAMES){this._stopRecording();return}}else return;if(((e=this._sessionWs)==null?void 0:e.readyState)===WebSocket.OPEN&&t.pcm16)try{this._sessionWs.send(t.pcm16)}catch{}}}_stopRecording(){var t;if(this._isRunning){if(this._recordingCommitted=!0,this._teardownAudioGraph(),((t=this._sessionWs)==null?void 0:t.readyState)===WebSocket.OPEN){try{this._sessionWs.send(JSON.stringify({type:"input_audio_buffer.commit"}))}catch{}try{this._sessionWs.send(new ArrayBuffer(0))}catch{}}this._emit("intent"),this._armIntentTimeout()}}_armIntentTimeout(){this._clearIntentTimeout(),this._intentTimeoutMs>0&&(this._intentTimeoutTimer=setTimeout(()=>{var e,n;if(!this._isRunning)return;const t=this._answerQuestionId?"语音等待超时，请查看这条建议的处理结果。":"AI 响应超时";(n=(e=this._cb).onError)==null||n.call(e,t),this._emit("error",t),this._cleanup()},this._intentTimeoutMs))}_clearIntentTimeout(){this._intentTimeoutTimer!==null&&(clearTimeout(this._intentTimeoutTimer),this._intentTimeoutTimer=null)}_teardownAudioGraph(){if(this._workletNode){try{this._workletNode.port.onmessage=null,this._workletNode.disconnect()}catch{}this._workletNode=null}if(this._legacyProcessor){try{this._legacyProcessor.disconnect(),this._legacyProcessor.onaudioprocess=null}catch{}this._legacyProcessor=null}if(this._inputNode){try{this._inputNode.disconnect()}catch{}this._inputNode=null}if(this._audioCtx){const t=this._audioCtx;this._audioCtx=null,t.close().catch(()=>{})}this._mediaStream&&(this._mediaStream.getTracks().forEach(t=>{try{t.stop()}catch{}}),this._mediaStream=null)}_resolveGatewayBaseUrl(){var e;const t=(e=this._options.gatewayBaseUrl)==null?void 0:e.trim();return t?t.replace(/\/$/,""):window.location.origin}_resolveScreenToken(){var t;return((t=this._options.screenToken)==null?void 0:t.trim())||localStorage.getItem("screen_token")||""}_buildAuthHeaders(t){return{"Content-Type":"application/json",Authorization:`Bearer ${t}`}}async _createVoiceSession(t,e,n={}){var o;const s=await fetch(`${t}/api/v1/voice/session`,{method:"POST",headers:this._buildAuthHeaders(e),body:JSON.stringify({sample_rate:kt,audio_format:"pcm16",...n}),signal:(o=this._abort)==null?void 0:o.signal});let r={};try{r=await s.json()}catch{}if(!s.ok){const a=(r==null?void 0:r.error)||s.statusText;throw Object.assign(new Error(`Gateway 语音会话创建失败 (${s.status}): ${a||"unknown error"}`),{status:s.status})}return r}async _openGatewaySockets(t,e,n=this._runId){var b,T;const s=this._toWsBase(t),r=e.ws_url||e.wsUrl||`${s}/api/v1/voice/session?session_id=${encodeURIComponent(this._sessionId||"")}`,o=e.events_ws_url||e.eventsWsUrl||`${s}/api/v1/events?topic=voice&session_id=${encodeURIComponent(this._sessionId||"")}`,a=this._sessionWs=new WebSocket(r),c=this._eventsWs=new WebSocket(o);a.binaryType="arraybuffer";let l=a.readyState===WebSocket.OPEN;const d=S=>C=>{this._currentRun(n)&&S(C)},u=d(()=>{l=!0}),h=d(()=>{var S;if(!(this._closingByClient||!this._isRunning)){if(l&&(this._recordingCommitted||this._doneReceived||this._audioElem!==null||((S=this._question)==null?void 0:S.phase)==="announce")){this._sessionWs===a&&(this._sessionWs=null);return}this._onGatewaySocketClosed()}}),f=d(()=>{if(!(this._closingByClient||!this._isRunning)){if(this._doneReceived&&this._audioElem!==null){this._eventsWs===c&&(this._eventsWs=null);return}this._onGatewaySocketClosed()}}),m=d(this._onSessionWsError),g=d(this._onEventsWsError),R=d(this._onEventsSocketMessage);a.addEventListener("open",u),a.addEventListener("close",h),a.addEventListener("error",m),c.addEventListener("message",R),c.addEventListener("close",f),c.addEventListener("error",g),this._socketCleanup=()=>{a.removeEventListener("open",u),a.removeEventListener("close",h),a.removeEventListener("error",m),c.removeEventListener("message",R),c.removeEventListener("close",f),c.removeEventListener("error",g)},await Promise.all([this._waitSocketOpen(a,"voice session",(b=this._abort)==null?void 0:b.signal),this._waitSocketOpen(c,"voice events",(T=this._abort)==null?void 0:T.signal)])}_mapIncomingVoiceEvent(t){var n,s,r,o,a,c,l,d,u,h,f,m;const e=String((t==null?void 0:t.type)||(t==null?void 0:t.event)||(t==null?void 0:t.name)||"").trim();return e==="stt_result"?{type:"stt_result",text:(t==null?void 0:t.text)||((n=t==null?void 0:t.result)==null?void 0:n.text)||((r=(s=t==null?void 0:t.data)==null?void 0:s.stt_output)==null?void 0:r.text)||((o=t==null?void 0:t.data)==null?void 0:o.text)||""}:e==="intent_result"?{type:"intent_result",owner_question_id:t==null?void 0:t.owner_question_id,owner_question_answered:(t==null?void 0:t.owner_question_answered)===!0,owner_question_continue:(t==null?void 0:t.owner_question_continue)===!0,owner_question_answer_expires_at:t==null?void 0:t.owner_question_answer_expires_at,reply:(t==null?void 0:t.reply)||(t==null?void 0:t.text)||((a=t==null?void 0:t.result)==null?void 0:a.reply)||((h=(u=(d=(l=(c=t==null?void 0:t.data)==null?void 0:c.intent_output)==null?void 0:l.response)==null?void 0:d.speech)==null?void 0:u.plain)==null?void 0:h.speech)||""}:e==="tts_url"?{type:"tts_url",url:(t==null?void 0:t.url)||(t==null?void 0:t.audio_url)||((m=(f=t==null?void 0:t.data)==null?void 0:f.tts_output)==null?void 0:m.url)||""}:e==="done"?{type:"done"}:e==="error"?{type:"error",message:(t==null?void 0:t.message)||(t==null?void 0:t.error)||"语音管道错误"}:this._mapLegacyVoiceEvent(t,e)}_mapLegacyVoiceEvent(t,e){var n,s,r,o,a,c,l,d,u,h,f,m;return this._enableLegacyVoiceEventCompat?e==="stt-end"||e==="transcript_final"?{type:"stt_result",text:(t==null?void 0:t.text)||((n=t==null?void 0:t.result)==null?void 0:n.text)||((r=(s=t==null?void 0:t.data)==null?void 0:s.stt_output)==null?void 0:r.text)||((o=t==null?void 0:t.data)==null?void 0:o.text)||"",legacy_type:e}:e==="intent-end"||e==="reply"?{type:"intent_result",reply:(t==null?void 0:t.reply)||(t==null?void 0:t.text)||((a=t==null?void 0:t.result)==null?void 0:a.reply)||((h=(u=(d=(l=(c=t==null?void 0:t.data)==null?void 0:c.intent_output)==null?void 0:l.response)==null?void 0:d.speech)==null?void 0:u.plain)==null?void 0:h.speech)||"",legacy_type:e}:e==="tts-end"||e==="audio_url"?{type:"tts_url",url:(t==null?void 0:t.url)||(t==null?void 0:t.audio_url)||((m=(f=t==null?void 0:t.data)==null?void 0:f.tts_output)==null?void 0:m.url)||"",legacy_type:e}:e==="pipeline_end"||e==="session_end"?{type:"done",legacy_type:e}:null:null}_resolveMediaUrl(t){if(/^https?:\/\//i.test(t))return t;const e=this._resolveGatewayBaseUrl();return t.startsWith("/")?`${e}${t}`:`${e}/${t}`}_playTts(t){this._releaseAudioElem();const e=new Audio(t),n=this._runId,s=()=>{!this._currentRun(n)||this._audioElem!==e||(this._announcementPlayed=!0,this._finishReply())},r=()=>{var o,a;!this._currentRun(n)||this._audioElem!==e||(this._announcementDone?((a=(o=this._cb).onError)==null||a.call(o,"问题未播放成功，请点击播放问题重试，或使用按钮回答。"),this._emit("error")):this._emit("idle"),this._cleanup())};e.addEventListener("ended",s),e.addEventListener("error",r),this._audioElem=e,this._audioElemHandlers={ended:s,error:r},e.play().catch(r)}_finishReply(){var e;const t=((e=this._question)==null?void 0:e.retryAfterReply)&&this._currentQuestionId();this._cleanup(),t?this.start():this._emit("idle")}_releaseAudioElem(){const t=this._audioElem;if(t){try{t.pause()}catch{}this._audioElemHandlers.ended&&t.removeEventListener("ended",this._audioElemHandlers.ended),this._audioElemHandlers.error&&t.removeEventListener("error",this._audioElemHandlers.error);try{t.src="",t.load()}catch{}this._audioElem=null,this._audioElemHandlers={}}}_emit(t,e){var n,s;this._stage=t,(s=(n=this._cb).onStageChange)==null||s.call(n,t,e)}_cleanup(){var t,e,n;if(this._runId++,(t=this._abort)==null||t.abort(),this._abort=void 0,(e=this._announcementDone)==null||e.call(this,{played:this._announcementPlayed,sessionId:this._sessionId||""}),this._announcementDone=void 0,this._questionTimer!==null&&clearTimeout(this._questionTimer),this._questionTimer=null,this._isRunning=!1,this._closingByClient=!0,this._recordingCommitted=!1,this._doneReceived=!1,this._stage="idle",this._hasSpeechStarted=!1,this._clearIntentTimeout(),(n=this._socketCleanup)==null||n.call(this),this._socketCleanup=void 0,this._sessionWs&&this._sessionWs.readyState<2)try{this._sessionWs.close(1e3,"client_cleanup")}catch{}if(this._eventsWs&&this._eventsWs.readyState<2)try{this._eventsWs.close(1e3,"client_cleanup")}catch{}this._sessionWs=null,this._eventsWs=null,this._sessionId=null,this._answerQuestionId=void 0,this._teardownAudioGraph(),this._releaseAudioElem()}_toWsBase(t){return t.startsWith("https://")?`wss://${t.slice(8)}`:t.startsWith("http://")?`ws://${t.slice(7)}`:t}_waitSocketOpen(t,e,n){return new Promise((s,r)=>{if(t.readyState===WebSocket.OPEN){s();return}if(n!=null&&n.aborted||t.readyState>=2){r(new Error(`${e} 已关闭`));return}const o=()=>{l(),s()},a=()=>{l(),r(new Error(`${e} 连接失败`))},c=()=>{l(),r(new Error(`${e} 已关闭`))},l=()=>{t.removeEventListener("open",o),t.removeEventListener("error",a),t.removeEventListener("close",c),n==null||n.removeEventListener("abort",c)};t.addEventListener("open",o),t.addEventListener("error",a),t.addEventListener("close",c),n==null||n.addEventListener("abort",c,{once:!0})})}_normalizeError(t){const e=(t==null?void 0:t.name)||"",n=(t==null?void 0:t.message)||String(t||"未知错误");return e==="NotAllowedError"||/permission/i.test(n)?"请允许浏览器使用麦克风":e==="NotFoundError"?"未检测到可用麦克风设备":e==="NotReadableError"?"麦克风被其他应用占用":`语音链路错误: ${n}`}}class fr{constructor(t){this._state="stopped",this._audioCtx=null,this._stream=null,this._source=null,this._workletNode=null,this._legacyProcessor=null,this._activationFrames=0,this.ACTIVATION_THRESHOLD=7,this.ENERGY_THRESHOLD=.02,this._cooldownTimer=null,this.COOLDOWN_MS=8e3,this._onActivated=t}get isListening(){return this._state==="listening"}async start(){if(this._state!=="stopped")return this._state==="listening";try{return this._stream=await navigator.mediaDevices.getUserMedia({audio:{sampleRate:kt,channelCount:1,echoCancellation:!0,noiseSuppression:!0}}),this._audioCtx=new(window.AudioContext||window.webkitAudioContext)({sampleRate:kt}),this._source=this._audioCtx.createMediaStreamSource(this._stream),await this._tryAttachWorklet(this._audioCtx,this._source)||this._attachLegacyProcessor(this._audioCtx,this._source),this._state="listening",!0}catch(t){return console.warn("[AlwaysOnVAD] 麦克风访问失败，免唤醒模式不可用:",(t==null?void 0:t.message)||t),this._teardown(),this._state="stopped",!1}}pause(){this._state==="listening"&&(this._state="paused")}resume(){this._cooldownTimer!==null&&(clearTimeout(this._cooldownTimer),this._cooldownTimer=null),this._state==="paused"&&(this._cooldownTimer=setTimeout(()=>{if(this._cooldownTimer=null,this._state==="paused"){if(!this._stream){this._state="stopped",this.start();return}this._state="listening",this._activationFrames=0}},this.COOLDOWN_MS))}stop(){this._state="stopped",this._cooldownTimer!==null&&(clearTimeout(this._cooldownTimer),this._cooldownTimer=null),this._teardown()}async _tryAttachWorklet(t,e){if(!t.audioWorklet)return!1;try{const n=un(hr,"vad");await t.audioWorklet.addModule(n);const s=new AudioWorkletNode(t,"vad-energy-processor",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],processorOptions:{chunkSize:Wi}});return s.port.onmessage=r=>{const o=r.data;!o||o.type!=="energy"||this._handleEnergy(o.rms||0)},e.connect(s),this._workletNode=s,!0}catch(n){return console.warn("[AlwaysOnVAD] AudioWorklet 不可用，回退 ScriptProcessor:",n),!1}}_attachLegacyProcessor(t,e){const n=t.createScriptProcessor(Wi,1,1);n.onaudioprocess=s=>{if(this._state!=="listening")return;const r=s.inputBuffer.getChannelData(0);let o=0;for(let c=0;c<r.length;c++)o+=r[c]*r[c];const a=Math.sqrt(o/r.length);this._handleEnergy(a)},e.connect(n),n.connect(t.destination),this._legacyProcessor=n}_handleEnergy(t){this._state==="listening"&&(t>this.ENERGY_THRESHOLD?(this._activationFrames++,this._activationFrames>=this.ACTIVATION_THRESHOLD&&(this._activationFrames=0,this._state="paused",this._teardown(),this._onActivated())):this._activationFrames=0)}_teardown(){if(this._workletNode){try{this._workletNode.port.onmessage=null,this._workletNode.disconnect()}catch{}this._workletNode=null}if(this._legacyProcessor){try{this._legacyProcessor.disconnect(),this._legacyProcessor.onaudioprocess=null}catch{}this._legacyProcessor=null}if(this._source){try{this._source.disconnect()}catch{}this._source=null}if(this._audioCtx){const t=this._audioCtx;this._audioCtx=null,t.close().catch(()=>{})}this._stream&&(this._stream.getTracks().forEach(t=>{try{t.stop()}catch{}}),this._stream=null)}}function gr(i){var t,e,n;return i?p`
    <div class="action-notice ${i.tone}" role="status" aria-live="polite">
      <div>${i.text}</div>
      ${i.receipt||i.request?p`
        <details class="receipt-engineering">
          <summary>工程视图</summary>
          <dl>
            <dt>request_id</dt>
            <dd>${((t=i.receipt)==null?void 0:t.requestId)||((e=i.request)==null?void 0:e.requestId)}</dd>
            ${i.receipt?p`
              <dt>transaction_id</dt><dd>${i.receipt.transactionId}</dd>
              <dt>effect_status</dt><dd>${i.receipt.effectStatus}</dd>
              <dt>reason</dt><dd>${i.receipt.reason||"未提供"}</dd>
              <dt>stage</dt><dd>${i.receipt.stage||"未提供"}</dd>
            `:p`
              <dt>entity_id</dt><dd>${(n=i.request)==null?void 0:n.entityId}</dd>
              <dt>result</dt><dd>unknown</dd>
            `}
          </dl>
        </details>
      `:""}
    </div>
  `:""}function mr(i){return i?p`
    <div style="position:absolute; bottom:130px; left:50%; transform:translateX(-50%); width:90%; background:linear-gradient(90deg, var(--ai-purple), var(--ai-cyan)); padding:20px 40px; border-radius:32px; box-shadow:0 15px 50px rgba(0,229,255,0.3); animation:slideUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); display:flex; align-items:center; gap:20px;">
      <span class="icon-main" style="color:white; font-size:32px;">auto_awesome</span>
      <span style="font-size:18px; font-weight:800; color:white;">${i}</span>
    </div>
  `:""}function vr(i,t,e){return i?p`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="关键视觉事件弹层">
      <div class="critical-card">
        <div class="critical-header">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="pulse-dot" style="background:#ff5252;"></span>
            <span style="font-weight:900; color:#ff5252; letter-spacing:1px; font-size:12px;">关键视觉事件</span>
          </div>
          <div class="critical-time" style="font-size:12px; opacity:0.4; font-weight:700;">
            ${new Date(i.time*1e3).toLocaleTimeString()}
          </div>
        </div>
        <div class="critical-camera-name" style="margin: 12px 0; font-size:18px; font-weight:800; display:flex; align-items:center; gap:8px;">
          <span class="icon-main" style="font-size:24px; opacity:0.5;">videocam</span>
          ${i.camera_name}
        </div>
        <div class="critical-snapshot-box" style="width:100%; border-radius:24px; overflow:hidden; position:relative; aspect-ratio:16/9; background:#000;">
          <img src="${t}${i.snapshot}" style="width:100%; height:100%; object-fit:cover;" alt="关键事件截图">
          <div class="snapshot-label" style="position:absolute; bottom:16px; left:16px; background:rgba(0,0,0,0.6); padding:6px 12px; border-radius:8px; font-size:11px; font-weight:700; backdrop-filter:blur(10px);">检测到人员停留</div>
        </div>
        <div class="critical-ai-insight" style="margin-top:20px; padding:20px; background:rgba(179,136,255,0.08); border-radius:20px; border:1px solid rgba(179,136,255,0.15); display:flex; gap:16px; align-items:flex-start;">
          <span class="icon-main" style="color:var(--ai-purple); font-size:32px;">psychology</span>
          <div style="flex:1;">
            <div style="font-size:10px; opacity:0.5; font-weight:900; margin-bottom:6px; letter-spacing:1px;">AI 洞察</div>
            <div style="font-size:14px; font-weight:600; line-height:1.6; color:rgba(255,255,255,0.9);">
              网关回流了门口视觉事件，置信度 ${Math.round(i.score*100)}%。中控屏只负责展示，不补造 Presence、候选或设备状态。
            </div>
          </div>
        </div>
        <div class="critical-actions" style="margin-top:24px; display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <button class="critical-btn secondary"
            style="padding:18px; border-radius:16px; border:1px solid rgba(255,255,255,0.1); background:rgba(255,255,255,0.05); color:white; font-weight:800; font-size:15px; cursor:pointer;"
            @click="${e}">忽略此事件</button>
          <button class="critical-btn primary"
            style="padding:18px; border-radius:16px; border:none; background:var(--ai-purple); color:white; font-weight:800; font-size:15px; cursor:pointer; box-shadow:0 8px 24px rgba(179,136,255,0.3);"
            @click="${e}">知道了</button>
        </div>
      </div>
    </div>
  `:""}function _r(i,t,e,n,s,r,o){return i?p`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="设备控制确认" @click="${r}">
      <div class="confirmation-card" @click="${a=>a.stopPropagation()}">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:16px;">
          <div style="display:flex; flex-direction:column; gap:10px;">
            <div class="confirmation-chip">
              <span class="icon-main" style="font-size:16px;">verified_user</span>
              ${e(i.challenge.riskLevel)}
            </div>
            <div>
              <div style="font-size:20px; font-weight:900; color:var(--t-text);">该操作需要主人确认</div>
              <div style="font-size:13px; line-height:1.6; color:var(--t-text-sec); margin-top:8px;">
                ${n(i.entityId)}
                将执行“${s(i.detail)}”。
                中控屏不会重发命令，确认后只向网关提交一次确认请求。
              </div>
            </div>
          </div>
          <button
            style="width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,0.05); color:white; cursor:pointer;"
            ?disabled="${t}"
            @click="${r}"
          >
            <span class="icon-main">close</span>
          </button>
        </div>
        <div style="margin-top:18px; padding:14px 16px; border-radius:18px; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.06);">
          <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec);">
            <span>设备</span>
            <span style="font-weight:800; color:var(--t-text);">${i.entityId}</span>
          </div>
          <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec); margin-top:10px;">
            <span>确认单号</span>
            <span style="font-weight:800; color:var(--t-text);">${i.challenge.claimId}</span>
          </div>
          ${i.challenge.expiresAt?p`
            <div style="display:flex; justify-content:space-between; gap:12px; font-size:12px; color:var(--t-text-sec); margin-top:10px;">
              <span>有效期</span>
              <span style="font-weight:800; color:var(--t-text);">${i.challenge.expiresAt}</span>
            </div>
          `:""}
        </div>
        <div class="confirmation-actions">
          <button class="confirmation-btn" ?disabled="${t}" @click="${r}">取消</button>
          <button class="confirmation-btn primary" ?disabled="${t}" @click="${o}">
            ${t?"确认中...":"确认执行"}
          </button>
        </div>
      </div>
    </div>
  `:""}function br(i,t){return i?p`
    <div class="critical-overlay" role="dialog" aria-modal="true" aria-label="设备详情控制面板" @click="${t}">
      <div class="detail-card" @click="${e=>e.stopPropagation()}">
        <div class="detail-header">
          <div style="display:flex; align-items:center; gap:16px;">
            <div class="icon-box" style="width:48px; height:48px; border-radius:14px; background:rgba(255,255,255,0.05); display:flex; align-items:center; justify-content:center;">
              <span class="icon-main" style="font-size:24px;">
                ${i.type==="light"?"lightbulb":"ac_unit"}
              </span>
            </div>
            <div>
              <div style="font-size:10px; opacity:0.45; font-weight:900; letter-spacing:1px; margin-bottom:4px;">设备详情控制面板</div>
              <div style="font-size:18px; font-weight:800;">${i.name}</div>
              <div style="font-size:12px; opacity:0.4;">${i.room}</div>
            </div>
          </div>
          <button
            style="width:40px; height:40px; border-radius:50%; border:none; background:rgba(255,255,255,0.05); color:white; cursor:pointer;"
            @click="${t}"
          >
            <span class="icon-main">close</span>
          </button>
        </div>
        <div class="detail-content" style="margin-top:24px;">
          ${i.type==="light"?p`
            <light-detail-panel .device="${i}"></light-detail-panel>
          `:i.type==="climate"?p`
            <climate-detail-panel .device="${i}"></climate-detail-panel>
          `:""}
        </div>
      </div>
    </div>
  `:""}const yr=(function(){const t=typeof document<"u"&&document.createElement("link").relList;return t&&t.supports&&t.supports("modulepreload")?"modulepreload":"preload"})(),wr=function(i,t){return new URL(i,t).href},Vi={},xr=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let o=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));s=o(e.map(d=>{if(d=wr(d,n),d in Vi)return;Vi[d]=!0;const u=d.endsWith(".css"),h=u?'[rel="stylesheet"]':"";if(!!n)for(let g=a.length-1;g>=0;g--){const R=a[g];if(R.href===d&&(!u||R.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${h}`))return;const m=document.createElement("link");if(m.rel=u?"stylesheet":yr,u||(m.as="script"),m.crossOrigin="",m.href=d,l&&m.setAttribute("nonce",l),document.head.appendChild(m),u)return new Promise((g,R)=>{m.addEventListener("load",g),m.addEventListener("error",()=>R(new Error(`Unable to preload CSS for ${d}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return t().catch(r)})};function Fe(){var e;if(typeof window>"u"||typeof document>"u"||typeof URLSearchParams!="function")return;const i=new URLSearchParams(((e=window.location)==null?void 0:e.search)||""),t=(i.get("v5")||i.get("mode")||i.get("view")||"").toLowerCase();(t==="1"||t==="true"||t==="v5"||t==="mobile"||t==="wall")&&xr(()=>import("./redesign-shell-rHl7pk5r.js"),[],import.meta.url).then(()=>{var s;const n=(s=document.querySelector)==null?void 0:s.call(document,"smart-app-shell");n&&n.replaceWith(document.createElement("smart-redesign-shell"))})}var Sr=Object.defineProperty,Er=Object.getOwnPropertyDescriptor,O=(i,t,e,n)=>{for(var s=n>1?void 0:n?Er(t,e):t,r=i.length-1,o;r>=0;r--)(o=i[r])&&(s=(n?o(t,e,s):o(s))||s);return n&&s&&Sr(t,e,s),s};let D=class extends M{constructor(){super(...arguments),this.activeRoomId="all",this.aiState={status:"idle",lastAction:"",lastCorrection:"",recentAiActions:[],actionHistory:[],voiceStatus:"idle",voiceReply:"",lastStt:""},this.devices=[],this.feedState={ai:"loading",energy:"loading",frigate:"loading",observedAt:""},this.energyStats=[],this.frigateEvents=[],this.criticalEvent=null,this.activeDetailEntity=null,this.isRecording=!1,this.isConnected=!1,this.isConfiguring=!1,this.connectionError="",this.isPairingStep=!1,this.gatewayBase="",this.screenToken="",this.pairingCode="",this.authUrl="",this.qrDataUrl="",this.isPairing=!1,this.voiceText="点击开始语音指令",this.voiceReply="",this.waveData=new Array(20).fill(0),this.pipelineStage="idle",this.theme="dark",this.actionNotice=null,this.pendingDeviceControlConfirmation=null,this.isConfirmingDeviceControl=!1,this._voicePipeline=null,this._questionAnnouncement=!1,this._alwaysOnVad=null,this._lastStt="",this._actionNoticeTimer=null,this.alwaysOnEnabled=!1,this._expressWatch=null,this._pairingPollTimer=null,this._sceneRefreshTimer=null,this._removeStateListener=null,this._removeAuthorizationFailureListener=null,this.rooms=[{id:"all",name:"全部"}],this.scenes=[],this.scenesError="",this.probeStatus=""}firstUpdated(){const i=localStorage.getItem("sa-theme");i&&(this.theme=i,i==="light"&&this.classList.add("theme-light")),Promise.resolve().then(()=>this._initConnection())}_toggleTheme(){this.theme=this.theme==="dark"?"light":"dark",this.theme==="light"?this.classList.add("theme-light"):this.classList.remove("theme-light"),localStorage.setItem("sa-theme",this.theme)}async _initConnection(){const i=new URLSearchParams(window.location.search),t=i.get("screen_token");if(t){this.screenToken=t,localStorage.setItem("screen_token",t);try{i.delete("screen_token");const e=i.toString(),n=window.location.pathname+(e?`?${e}`:"")+window.location.hash;window.history.replaceState({},"",n)}catch{}}else this.screenToken=localStorage.getItem("screen_token")||"";this.gatewayBase=window.location.origin,this.screenToken?this._tryConnect():(this.isConfiguring=!0,this.isPairingStep=!1,this._startExpressWatch())}_startExpressWatch(){this._expressWatch??(this._expressWatch=new Pn),this._expressWatch.start({isActive:()=>this.isConfiguring&&!this.isConnected&&!this.isPairing,getGatewayBase:()=>this.gatewayBase,onStatus:i=>{this.probeStatus=i},onAuthorized:i=>{const t=i.screen_token||"";t&&(this.screenToken=t,localStorage.setItem("screen_token",t));const e=window.location.origin.includes(":5173");this.gatewayBase=e?"":i.url||this.gatewayBase.trim(),this._tryConnect()}})}_stopExpressWatch(){var i;(i=this._expressWatch)==null||i.stop()}_stopPairingPoll(){this._pairingPollTimer!==null&&(clearTimeout(this._pairingPollTimer),this._pairingPollTimer=null)}_handleScreenAuthorizationRequired(){var i,t;this._stopExpressWatch(),(i=this._voicePipeline)==null||i.stop(),this._voicePipeline=null,(t=this._alwaysOnVad)==null||t.stop(),this._alwaysOnVad=null,this.alwaysOnEnabled=!1,this.isRecording=!1,this._sceneRefreshTimer&&(clearInterval(this._sceneRefreshTimer),this._sceneRefreshTimer=null),localStorage.removeItem("screen_token"),this.screenToken="",this.isConnected=!1,this.isConfiguring=!0,this.isPairing=!1,this.isPairingStep=!1,this.connectionError="访问令牌无效或已过期，请重新配对。",this._startExpressWatch()}_subscribeToScreenState(){var i;(i=this._removeStateListener)==null||i.call(this),this._removeStateListener=xt.subscribe((t,e,n,s,r,o,a)=>{a&&(this.feedState={...a}),this.devices=[...t],this.aiState={...e},this.energyStats=[...n],this.frigateEvents=[...s],this.rooms=[...r],this.criticalEvent=o})}disconnectedCallback(){var i,t,e,n;super.disconnectedCallback(),(i=this._removeStateListener)==null||i.call(this),(t=this._removeAuthorizationFailureListener)==null||t.call(this),this._sceneRefreshTimer&&clearInterval(this._sceneRefreshTimer),this._actionNoticeTimer&&(clearTimeout(this._actionNoticeTimer),this._actionNoticeTimer=null),this._stopExpressWatch(),this._stopPairingPoll(),(e=this._voicePipeline)==null||e.stop(),(n=this._alwaysOnVad)==null||n.stop()}_renderAiStatus(){return p`<div role="status">${ce(this.feedState.ai)}</div>
      <ai-status-panel .aiState="${this.aiState}"></ai-status-panel>`}async _tryConnect(){var i;this._stopExpressWatch();try{if(this.connectionError="",!this.screenToken)throw new Error("SCREEN_TOKEN_REQUIRED");if((i=this._removeAuthorizationFailureListener)==null||i.call(this),this._removeAuthorizationFailureListener=xt.subscribeAuthorizationRequired(()=>{this._handleScreenAuthorizationRequired()}),!await xt.refreshManagedDevices())throw new Error("SCREEN_READ_MODEL_UNAVAILABLE");this.isConnected=!0,this.isConfiguring=!1;const n=localStorage.getItem("sa_voice_legacy_event_compat")==="1";this._voicePipeline=new pr({gatewayBaseUrl:this.gatewayBase||window.location.origin,screenToken:this.screenToken,enableLegacyVoiceEventCompat:n},{onStageChange:(s,r)=>{var o,a,c;this.pipelineStage=s,s==="starting"&&((o=this._alwaysOnVad)==null||o.pause(),this.voiceText=r||"正在连接语音…"),s==="stt"?(this.isRecording=!0,this.voiceText="正在聆听中..."):s==="intent"?(this.isRecording=!1,this._lastStt||(this.voiceText="AI 理解中...")):s==="tts"||s==="playing"?this.voiceText=this.voiceReply||"正在生成回复...":s==="idle"?(this.isRecording=!1,this.voiceText=this.alwaysOnEnabled?"随时说话...":"点击开始语音指令",this.waveData=new Array(20).fill(0),this._lastStt="",setTimeout(()=>{this.voiceReply=""},8e3),this.alwaysOnEnabled&&!this._questionAnnouncement&&((a=this._alwaysOnVad)==null||a.resume())):s==="error"&&(this.isRecording=!1,this.voiceText=this.alwaysOnEnabled?"出错了，继续监听中...":r||"出现错误，请重试",this.waveData=new Array(20).fill(0),this._lastStt="",this.alwaysOnEnabled&&!this._questionAnnouncement&&((c=this._alwaysOnVad)==null||c.resume()))},onSttResult:s=>{this._lastStt=s,this.voiceText=`"${s}"`},onReply:s=>{this.voiceReply=s},onOwnerQuestionAnswered:()=>{window.dispatchEvent(new Event("owner-questions-changed"))},onError:s=>{var r;console.error("[VoicePipeline]",s),this.voiceText=s,this.isRecording=!1,this.alwaysOnEnabled&&!this._questionAnnouncement&&((r=this._alwaysOnVad)==null||r.resume())},onWaveData:s=>{this.waveData=[...s]}}),this._alwaysOnVad=new fr(async()=>{!this._voicePipeline||this._voicePipeline.isRunning||this._questionAnnouncement||(this.voiceText="检测到语音，正在识别...",await this._voicePipeline.start())}),this._subscribeToScreenState(),await this._refreshAiScenes(),this._sceneRefreshTimer&&clearInterval(this._sceneRefreshTimer),this._sceneRefreshTimer=setInterval(()=>{document.visibilityState!=="hidden"&&this._refreshAiScenes()},3e4)}catch(t){if(console.error("Connection failed",t),t.message==="AUTH_REQUIRED"){this._handleScreenAuthorizationRequired();return}this.isConnected=!1,this.isConfiguring=!0,t.message==="SCREEN_TOKEN_REQUIRED"?this.connectionError="缺少访问令牌：请通过一键配对获取授权，或重新打开配对入口。":t.message==="SCREEN_SCOPE_FORBIDDEN"?this.connectionError="当前屏幕会话缺少读取权限，配对状态已保留。":this.connectionError=t.message==="AUTH_REQUIRED"?"访问令牌无效或已过期，请重新配对。":"无法连接到 SmartAgent 网关，请确认 add-on 正在运行后重试。"}}async _toggleVoice(){if(!this._voicePipeline){this.voiceText="语音功能初始化中...";return}this._voicePipeline.isRunning?this._voicePipeline.stop():await this._voicePipeline.start()}async _announceOwnerQuestion(i,t=!1){var n,s;const e=this._voicePipeline;if(!e||e.isRunning||this._questionAnnouncement||document.visibilityState==="hidden")return!1;this._questionAnnouncement=!0,(n=this._alwaysOnVad)==null||n.pause();try{return await e.askOwnerQuestion(i,t,(r,o)=>this._postGatewayJson(`/api/v1/owner-questions/${encodeURIComponent(i)}/voice-delivery`,{session_id:r.sessionId,played:r.played},o))}finally{this._questionAnnouncement=!1,this.alwaysOnEnabled&&!e.isRunning&&((s=this._alwaysOnVad)==null||s.resume())}}async _startRecording(){await this._toggleVoice()}async _stopRecording(){var i;(i=this._voicePipeline)==null||i.stop()}async _toggleAlwaysOn(){if(this._alwaysOnVad)if(this.alwaysOnEnabled)this._alwaysOnVad.stop(),this.alwaysOnEnabled=!1,this.voiceText="点击开始语音指令";else{const i=await this._alwaysOnVad.start();this.alwaysOnEnabled=i,this.voiceText=i?"随时说话...":"无法访问麦克风，免唤醒未开启"}}_renderActiveRoomView(){const i=this.activeRoomId,t=i==="all"?this.devices:this.devices.filter(r=>r.roomId===i);if(t.length===0&&i!=="all")return p`
        <div style="text-align: center; padding: 100px 20px; color: rgba(255,255,255,0.15);">
          <span class="icon-main" style="font-size: 64px; margin-bottom: 24px; display: block; opacity: 0.1;">devices_other</span>
          <div style="font-size: 16px; font-weight: 700;">该区域暂无托管设备</div>
        </div>
      `;const e=this.scenes.filter(r=>i==="all"?r.roomId==="all":r.roomId===i),n=this.devices.filter(r=>r.type==="scene"&&(i==="all"||r.roomId===i)),s=[{id:"light",name:"照明",icon:"lightbulb"},{id:"climate",name:"环境",icon:"thermostat"},{id:"cover",name:"遮蔽",icon:"curtains"},{id:"sensor",name:"感应",icon:"sensors"},{id:"other",name:"其他",icon:"more_horiz"}];return p`
      <div class="room-content" style="padding-top: 0;">
        <!-- 场景区 -->
        ${e.length>0||n.length>0||this.scenesError?p`
          <div class="category-group">
            <div class="section-label">
              <span class="icon-main">auto_awesome</span> 场景模式
            </div>
            ${this.scenesError?p`<div role="alert" style="font-size:12px; color:#FF5252; margin-bottom:8px;">${this.scenesError}</div>`:""}
            <div class="scene-grid-orb">
              ${e.map(r=>p`<scene-card .scene="${r}" .isAiRecommended="${r.isAi}"></scene-card>`)}
              ${n.map(r=>p`<scene-card .scene="${r}" .isAiRecommended="${!0}"></scene-card>`)}
            </div>
          </div>
        `:""}

        <!-- 设备分类区 -->
        ${s.map(r=>{const o=t.filter(c=>r.id==="other"?!["light","climate","cover","sensor","scene"].includes(c.type):c.type===r.id);if(o.length===0)return"";let a=`${o.length} 个设备`;if(r.id==="light"){const c=o.filter(l=>l.state==="on").length;a=c===0?"灯全部关了":`${c} 盏灯开启中`}return p`
            <div class="category-group">
              <div class="section-label">
                <span class="icon-main">${r.icon}</span> ${r.name} <span style="opacity:0.4; font-size:13px; font-weight:600; margin-left:8px;">| ${a}</span>
              </div>
              <div class="device-grid-orb">
                ${o.map(c=>{const l=this.aiState.recentAiActions.includes(c.id);return c.type==="light"?p`<light-card .device="${c}" .isAiControlled="${l}"></light-card>`:c.type==="climate"?p`<climate-card .device="${c}" .isAiControlled="${l}"></climate-card>`:c.type==="cover"?p`<cover-card .device="${c}" .isAiControlled="${l}"></cover-card>`:c.type==="sensor"?p`<sensor-card .device="${c}"></sensor-card>`:p`<generic-device-card .device="${c}" .isAiControlled="${l}"></generic-device-card>`})}
              </div>
            </div>
          `})}
      </div>
    `}_energyKwhValue(i){for(const t of["today_kwh"]){const e=i==null?void 0:i[t];if(e==null||e==="")continue;const n=Number(e);if(Number.isFinite(n))return n}return null}_formatTodayEnergyKwh(i){let t=!1;const e=(i||[]).reduce((n,s)=>{const r=this._energyKwhValue(s);return r===null?n:(t=!0,n+r)},0);return t?e>=100?`${Math.round(e)}kWh`:`${e.toFixed(1)}kWh`:"暂无日统计"}_renderEnvironmentInsights(){const i=this.rooms.filter(r=>r.id!=="all").length,t=this.energyStats||[],e=this.frigateEvents||[],n=this.screenToken?"已授权":"等待授权",s=this.alwaysOnEnabled?"免唤醒监听":"点击唤醒";return p`
      <div class="room-content insights-strip" aria-label="环境洞察、能耗与诊断">
        <div class="insights-grid">
          <section class="insight-card">
            <div class="insight-heading">
              <div class="insight-title">
                <span class="icon-main">energy_savings_leaf</span>
                <span>能耗面板</span>
              </div>
              <span class="insight-subtitle">${ce(this.feedState.energy)} · 表计当前读数</span>
            </div>
            <div class="insight-body">
              <energy-chart .stats="${t}"></energy-chart>
            </div>
          </section>

          <section class="insight-card">
            <div class="insight-heading">
              <div class="insight-title">
                <span class="icon-main">visibility</span>
                <span>视觉事件</span>
              </div>
              <span class="insight-subtitle">${ce(this.feedState.frigate)} · ${e.length} 条近期事件</span>
            </div>
            <div class="insight-body">
              <frigate-events-panel .events="${e}"></frigate-events-panel>
            </div>
          </section>

          <section class="insight-card" aria-label="极简设置与诊断">
            <div class="insight-heading">
              <div class="insight-title">
                <span class="icon-main">settings</span>
                <span>极简设置/诊断</span>
              </div>
              <span class="insight-subtitle">只读状态</span>
            </div>
            <div class="diagnostic-list">
              <div class="diagnostic-row">
                <span class="diagnostic-label">网关链路</span>
                <span class="diagnostic-value">${n}</span>
              </div>
              <div class="diagnostic-row">
                <span class="diagnostic-label">语音模式</span>
                <span class="diagnostic-value">${s}</span>
              </div>
              <div class="diagnostic-row">
                <span class="diagnostic-label">空间数量</span>
                <span class="diagnostic-value">${i} 个房间</span>
              </div>
              <div class="diagnostic-row">
                <span class="diagnostic-label">托管设备</span>
                <span class="diagnostic-value">${this.devices.length} 个设备</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    `}_gatewayApiBase(){let i=(this.gatewayBase||"").trim();return!i||window.location.origin.includes(":5173")?"":(i.startsWith("http")||(i="http://"+i),i.endsWith("/")?i.slice(0,-1):i)}_gatewayJsonHeaders(){const i={"Content-Type":"application/json"};return this.screenToken&&(i.Authorization=`Bearer ${this.screenToken}`),i}async _fetchGatewayJson(i){const t=await fetch(`${this._gatewayApiBase()}${i}`,{headers:this._gatewayJsonHeaders(),signal:AbortSignal.timeout(15e3)});return this._readGatewayJsonResponse(t)}async _postGatewayJson(i,t,e){const n=await fetch(`${this._gatewayApiBase()}${i}`,{method:"POST",headers:this._gatewayJsonHeaders(),body:JSON.stringify(t),signal:e?AbortSignal.any([e,AbortSignal.timeout(15e3)]):AbortSignal.timeout(15e3)});return this._readGatewayJsonResponse(n)}async _readGatewayJsonResponse(i){return An(i,{onUnauthorized:()=>this._handleScreenAuthorizationRequired(),throwAuthRequiredError:!0,requireJsonObjectOn2xx:!0})}async _refreshAiScenes(){try{const i=await this._fetchGatewayJson("/api/v1/ai-scenes"),t=je(i,"scenes").map(e=>this._normalizeAiScene(e)).filter(e=>!!e);this.scenes=Fn(t,Rn(this.rooms)),this.scenesError=""}catch(i){console.warn("[Scenes] 刷新 AI 场景失败:",i),this.scenesError="AI 场景加载失败，稍后自动重试"}}_normalizeAiScene(i){if(!i||typeof i!="object")return null;const t=String(i.id??"").trim();if(!t)return null;const e=String(i.status||i.lifecycle_state||"").trim().toLowerCase();if(e&&!["approved","active"].includes(e)||!(typeof i.executable=="boolean"?i.executable:Number(i.action_count||i.raw_action_count||0)>0))return null;const s=String(i.source_id||"").trim(),r=String(i.title||i.name||s||`AI 场景 ${t}`).trim();return{id:t,name:r,icon:Tn(i,s),isAi:!0,roomId:Dn(i,s,r),sourceId:s,gatewayTriggerPath:`/api/v1/ai-scenes/${encodeURIComponent(t)}/trigger`}}_knownRoomIdFromText(i){const t=i.toLowerCase();if(t.includes("全屋")||t.includes("全部")||t.includes("whole_home"))return"all";if(t.includes("厨房")||t.includes("kitchen"))return"kitchen";const e=t.includes("客厅")||t.includes("living"),n=t.includes("餐厅")||t.includes("dining");return e&&n?"living_dining":e?"living":n?"dining":t.includes("书房")||t.includes("study")?"study":t.includes("卧室")||t.includes("bedroom")?"bedroom":t.includes("卫生间")||t.includes("卫浴")||t.includes("bathroom")?"bathroom":t.includes("阳台")||t.includes("balcony")?"balcony":t.includes("玄关")||t.includes("entry")?"entry":t.includes("走廊")||t.includes("hallway")||t.includes("corridor")?"hallway":""}_mapRoomToId(i){const t=Bt(i)||this._knownRoomIdFromText(i);return t||String(i||"").trim().toLowerCase().replace(/\s+/g,"_")}_commandEntityId(i){var s;const t=(s=i.data)==null?void 0:s.entity_id,e=Array.isArray(t)?t[0]:t,n=String(e||"").trim();return n?n.includes(".")||!i.domain?n:`${i.domain}.${n}`:""}async _executeServiceThroughGateway(i,t){const e=this._commandEntityId(i);if(!e||!i.service)throw new Error("invalid_screen_service_call");return this._postGatewayJson(xn(e),Sn({service:i.service,data:i.data},t))}async _triggerAiSceneThroughGateway(i){const t=String(i||"").trim();if(!t)throw new Error("invalid_ai_scene_id");return this._postGatewayJson(`/api/v1/ai-scenes/${encodeURIComponent(t)}/trigger`,{})}_refreshDeviceStateAfterGatewayAction(){xt.refreshManagedDevices().catch(i=>{i instanceof Error&&i.message==="AUTH_REQUIRED"&&this._handleScreenAuthorizationRequired()}),setTimeout(()=>{xt.refreshManagedDevices().catch(i=>{i instanceof Error&&i.message==="AUTH_REQUIRED"&&this._handleScreenAuthorizationRequired()})},1200)}_showActionNotice(i,t,e,n=!1,s){this._actionNoticeTimer&&(clearTimeout(this._actionNoticeTimer),this._actionNoticeTimer=null),this.actionNotice={tone:i,text:t,receipt:e,request:s},!n&&(this._actionNoticeTimer=setTimeout(()=>{this.actionNotice=null,this._actionNoticeTimer=null},e?12e3:i==="error"?6500:4200))}_showDeviceControlTerminalReceipt(i,t,e,n){const s=En(i,t,e,n);return s?s.effectStatus==="verified_success"?(this._showActionNotice("success","设备状态已由网关回流验证成功",s),!0):(this._showActionNotice("warning","设备结果尚未确认，禁止自动重试",s),!0):!1}_executionFailureMessage(i){return kn(i)}_showExecutionFailure(i,t){const e=this._executionFailureMessage(i),n=e.startsWith("执行结果未知");this._showActionNotice(n?"warning":"error",e,void 0,n,n&&t?{requestId:t.requestId,entityId:t.entityId}:void 0)}_deviceControlChallengeFromError(i){return Cn(i)}_deviceLabel(i){var t;return((t=this.devices.find(e=>e.id===i))==null?void 0:t.name)||i}_serviceLabel(i){const t=String(i||"").trim().toLowerCase();return{turn_on:"开启",turn_off:"关闭",open_cover:"打开",close_cover:"关闭",stop_cover:"停止",set_cover_position:"调节开合",set_temperature:"调节温度",set_hvac_mode:"切换模式",set_fan_mode:"调节风速"}[t]||t||"执行"}_actionDescription(i){const t=[this._serviceLabel(i.service)],e=i.data||{},n=h=>{const f=Number(h);return Number.isFinite(f)?f:null},s=n(e.brightness_pct);s!==null&&t.push(`亮度 ${s}%`);const r=n(e.color_temp_kelvin);r!==null&&t.push(`色温 ${r}K`);const o=n(e.temperature);o!==null&&t.push(`温度 ${o}°C`);const a=n(e.position);a!==null&&t.push(`开合 ${a}%`);const c=n(e.transition);c!==null&&t.push(`过渡 ${c} 秒`);const l=String(e.hvac_mode||"").trim();l&&t.push(`模式 ${l}`);const d=String(e.fan_mode||"").trim();d&&t.push(`风速 ${d}`);const u=Array.isArray(e.rgb_color)?e.rgb_color.map(Number):[];return u.length===3&&u.every(Number.isFinite)&&t.push(`颜色 RGB(${u.join(", ")})`),t.join("，")}_riskLabel(i){const t=String(i||"").trim().toLowerCase();return t==="medium"?"中风险":t==="high"?"高风险":t==="critical"?"极高风险":t==="low"?"低风险":"需确认"}_dismissPendingDeviceControlConfirmation(){this.isConfirmingDeviceControl||(this.pendingDeviceControlConfirmation=null)}async _confirmPendingDeviceControl(){const i=this.pendingDeviceControlConfirmation;if(!(!i||this.isConfirmingDeviceControl)){this.isConfirmingDeviceControl=!0,this._showActionNotice("info","确认请求已提交，等待设备状态回流确认");try{const t=$n(i.challenge),e=await this._postGatewayJson(t.path,t.body);this.pendingDeviceControlConfirmation=null,this._showDeviceControlTerminalReceipt(e,i.requestId,i.challenge.bindingDigest,i.challenge.claimId)||this._showActionNotice("info","确认请求已提交，等待设备状态回流确认"),this._refreshDeviceStateAfterGatewayAction()}catch(t){if(t instanceof pt&&this._showDeviceControlTerminalReceipt(t.payload,i.requestId,i.challenge.bindingDigest,i.challenge.claimId)){this.pendingDeviceControlConfirmation=null,this._refreshDeviceStateAfterGatewayAction();return}const e=this._deviceControlChallengeFromError(t);e?this.pendingDeviceControlConfirmation={...i,challenge:e.challenge,responsePayload:e.responsePayload}:this.pendingDeviceControlConfirmation=null,console.error("[DeviceControl] 确认执行失败:",t),this._showExecutionFailure(t,i)}finally{this.isConfirmingDeviceControl=!1}}}async _handleServiceCall(i){var s;const t=i.detail;if(t.domain==="smart_agent"&&t.service==="trigger_ai_scene"){try{await this._triggerAiSceneThroughGateway(String(((s=t.data)==null?void 0:s.scene_id)||"")),this._showActionNotice("info","场景请求已提交，等待设备状态回流确认"),this._refreshDeviceStateAfterGatewayAction()}catch(r){console.error("[SceneTrigger] AI 场景触发失败:",r),this._showExecutionFailure(r)}return}const e=`screen-${Date.now()}-${Math.random().toString(36).slice(2,8)}`,n=this._commandEntityId(t);this._showActionNotice("info","执行请求已提交，等待设备状态回流确认");try{const r=await this._executeServiceThroughGateway(t,e);this.pendingDeviceControlConfirmation=null,this._showDeviceControlTerminalReceipt(r,e)||this._showActionNotice("info","执行请求已提交，等待设备状态回流确认"),this._refreshDeviceStateAfterGatewayAction()}catch(r){if(r instanceof pt&&this._showDeviceControlTerminalReceipt(r.payload,e)){this.pendingDeviceControlConfirmation=null,this._refreshDeviceStateAfterGatewayAction();return}const o=this._deviceControlChallengeFromError(r);if(o){this.pendingDeviceControlConfirmation={entityId:n,detail:t,requestId:e,challenge:o.challenge,responsePayload:o.responsePayload};return}console.error("[ServiceCall] 指令发送失败:",r),this._showExecutionFailure(r,{entityId:n,detail:t,requestId:e})}}async _startPairing(){if(!this.isPairing){this._stopExpressWatch(),this.isPairing=!0,this.pairingCode="",this.authUrl="",this.qrDataUrl="",this.connectionError="";try{let i=this.gatewayBase.trim();i&&!i.startsWith("http")&&(i="http://"+i),i.endsWith("/")&&(i=i.slice(0,-1));const t=await fetch(`${i}/api/v1/device/pair/start`,{method:"POST"});let e={};try{e=await t.json()}catch{e={}}if(!t.ok){const n=String((e==null?void 0:e.error)||(e==null?void 0:e.message)||`HTTP_${t.status}`);throw t.status===409&&n==="pairing_window_not_open"?new Error("PAIRING_WINDOW_NOT_OPEN"):new Error(n||"API_FAILED")}if(e.token){const n=e.screen_token||"";n&&(this.screenToken=n,localStorage.setItem("screen_token",n));const s=window.location.origin.includes(":5173");this.gatewayBase=s?"":e.url||i,this.isPairing=!1,this._tryConnect();return}this.pairingCode=e.code||"",this.authUrl=e.auth_url||"",this.authUrl&&(this.qrDataUrl=await Os.toDataURL(this.authUrl,{width:200,margin:1,color:{dark:"#1a1a2e",light:"#ffffff"}})),this.isPairingStep=!0,this._pollPairingStatus(i)}catch(i){console.error("Pairing failed",i),this.connectionError=(i==null?void 0:i.message)==="PAIRING_WINDOW_NOT_OPEN"?"请先在 8234 管理端「授权」页面点击开启配对，然后 60 秒内回到中控屏点击一键连接":"无法连接到配对服务器",this.isPairingStep=!1,this.isPairing=!1}}}async _pollPairingStatus(i){if(this.isPairing)try{const t=await fetch(`${i}/api/v1/device/pair/confirm`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:this.pairingCode})}),e=await t.json();if(!t.ok)throw new Error(String((e==null?void 0:e.error)||"API_FAILED"));if(e.ok){const n=e.screen_token||"";n&&(this.screenToken=n,localStorage.setItem("screen_token",n));const s=window.location.origin.includes(":5173");this.gatewayBase=s?"":e.url||i,this.isPairing=!1,this.isPairingStep=!1,this._stopPairingPoll(),this._tryConnect()}else e.error==="EXPIRED"?(this.connectionError='配对码已过期，请重新点击"一键连接"',this.isPairing=!1,this.isPairingStep=!1,this._stopPairingPoll()):(this._stopPairingPoll(),this._pairingPollTimer=setTimeout(()=>this._pollPairingStatus(i),2e3))}catch(t){console.warn("Polling pairing status failed",t),this._stopPairingPoll(),this.isPairing&&(this._pairingPollTimer=setTimeout(()=>this._pollPairingStatus(i),5e3))}}_renderConfigScreen(){return p`
      <div style="display:flex; height:100vh; align-items:center; justify-content:center; padding: 20px; box-sizing: border-box; overflow: hidden;">
        <glass-card variant="elevated" style="width: 100%; max-width: 480px; min-height: 420px; padding: clamp(32px, 8vw, 48px); display: flex; flex-direction: column; justify-content: center; gap: 40px; position: relative; border-radius: 32px;">
          
          <!-- 智能引导头部 -->
          <div style="text-align: center;">
            <div class="config-brand-title" style="font-size: clamp(34px, 9vw, 42px); line-height: 1.05; white-space: nowrap; font-weight: 900; background: linear-gradient(135deg, #B388FF 0%, #82B1FF 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin-bottom: 8px; letter-spacing: 0;">
              SmartAgent
            </div>
            <div style="opacity: 0.5; font-size: 15px; font-weight: 600; letter-spacing: 1px;">
              ${this.isPairingStep?"安全授权中":"准备就绪"}
            </div>
          </div>

          ${this.isPairingStep?this._renderPairingScreen():p`
            <div style="display: flex; flex-direction: column; gap: 28px; animation: zoomIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);">

              <div style="text-align: center; background: rgba(255,255,255,0.03); padding: 16px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05);">
                <div style="font-size: 12px; opacity: 0.4; margin-bottom: 4px;">当前连接入口</div>
                <div style="font-size: 14px; font-family: 'JetBrains Mono'; opacity: 0.8;">
                  ${window.location.origin}
                </div>
              </div>

              <button
                class="pairing-connect-button"
                @click="${this._startPairing}"
                style="background: linear-gradient(135deg, var(--glass-primary) 0%, #7C4DFF 100%); border: none; border-radius: 24px; padding: 32px; color: white; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 12px; transition: all 0.4s; position: relative; overflow: hidden;"
              >
                <div class="pulse-ring"></div>
                <span class="icon-main" style="font-size: 48px; position: relative; z-index: 1;">连</span>
                <div style="font-weight: 900; font-size: 22px; position: relative; z-index: 1;">一键连接</div>
                <div style="font-size: 13px; opacity: 0.8; font-weight: 500; position: relative; z-index: 1;">免扫码或扫码一键授权</div>
              </button>

              <div style="text-align: center; opacity: 0.3; font-size: 13px; font-weight: 500;">
                手动地址与手动令牌模式已禁用（仅网关链路）
              </div>

              ${this.probeStatus?p`
                <div style="text-align: center; font-size: 11px; opacity: 0.35; margin-top: -4px; font-family: 'JetBrains Mono', monospace;">
                  ${this.probeStatus}
                </div>
              `:""}
            </div>
          `}

          ${this.connectionError?p`
            <div style="position: absolute; bottom: 24px; left: 48px; right: 48px; text-align: center; color: #FF5252; font-size: 13px; background: rgba(255, 82, 82, 0.1); padding: 10px; border-radius: 12px; animation: shake 0.4s ease;">
              <span class="icon-main" style="font-size: 14px; vertical-align: middle; margin-right: 6px;">error</span>
              ${this.connectionError}
            </div>
          `:""}
        </glass-card>

        <style>
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes zoomIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          @keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 75% { transform: translateX(6px); } }
          
          .pulse-ring {
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            width: 100%; height: 100%;
            background: rgba(255,255,255,0.2);
            border-radius: 24px;
            animation: pulse 2s infinite;
            z-index: 0;
          }
          @keyframes pulse {
            0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
            100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
          }
        </style>
      </div>
    `}_renderPairingScreen(){return p`
      <div style="display: flex; flex-direction: column; gap: 20px; animation: fadeIn 0.4s ease;">
        
        <!-- 顶部：配对码数字（最醒目） -->
        <div style="text-align: center;">
          <div style="font-size: 11px; opacity: 0.4; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">手机访问 HA 输入配对码</div>
          <div style="display: flex; gap: 8px; justify-content: center;">
            ${(this.pairingCode||"").split("").map(i=>p`
              <div style="width: 38px; height: 52px; background: rgba(179,136,255,0.1); border: 2px solid rgba(179,136,255,0.3); border-radius: 12px; font-size: 26px; font-weight: 900; display: flex; align-items: center; justify-content: center; font-family: 'JetBrains Mono', monospace; color: #B388FF; box-shadow: 0 4px 16px rgba(179,136,255,0.2);">
                ${i}
              </div>
            `)}
          </div>
        </div>

        <!-- 中间：二维码（本地生成，不依赖外部API） -->
        <div style="display: flex; gap: 16px; align-items: center;">
          <div style="background: white; padding: 8px; border-radius: 16px; width: 100px; height: 100px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 20px rgba(179,136,255,0.2);">
            ${this.qrDataUrl?p`<img src="${this.qrDataUrl}" style="width:100%; height:100%;" alt="QR">`:p`<div style="font-size:11px; color:#888; text-align:center;">生成中...</div>`}
          </div>
          <div style="flex: 1; font-size: 12px; opacity: 0.6; line-height: 1.8;">
            <div style="font-weight: 700; opacity: 1; color: var(--glass-ai); font-size: 13px; margin-bottom: 6px;">如何操作</div>
            <div>① 手机扫码 <span style="opacity:0.4;">或</span></div>
            <div>① 手机打开 HA，进入开发者工具</div>
            <div>② 找到 SmartAgent → <code style="background:rgba(255,255,255,0.05); padding: 2px 6px; border-radius:4px;">配对确认</code></div>
            <div>③ 输入上方 <strong style="color:#B388FF">6位数字</strong> 后确认</div>
          </div>
        </div>

        <!-- 等待状态 -->
        <div style="background: rgba(179,136,255,0.05); padding: 14px 20px; border-radius: 16px; border: 1px solid rgba(179,136,255,0.1); display: flex; align-items: center; gap: 12px;">
          <div class="loader"></div>
          <div>
            <div style="font-size: 13px; font-weight: 600; color: var(--glass-ai);">等待手机确认...</div>
            <div style="font-size: 11px; opacity: 0.4; margin-top: 2px;">配对成功后将自动连接，下次打开无需再次授权</div>
          </div>
        </div>

        <div @click="${()=>{this._stopPairingPoll(),this.isPairingStep=!1,this.isPairing=!1}}"
             style="text-align: center; opacity: 0.3; font-size: 12px; cursor: pointer; padding: 4px;">
          取消并返回
        </div>
      </div>
    `}render(){return this.isConfiguring?this._renderConfigScreen():this.isConnected?p`
      <div class="container" 
        @service-call="${this._handleServiceCall}"
        @show-detail="${i=>{const t=this.devices.find(e=>e.id===i.detail.entityId);t&&(this.activeDetailEntity=t)}}"
      >
        <!-- 1. 侧边栏：AI 状态模块 -->
        <div class="sidebar">
          <div class="ai-brain-module">
            <div style="display:flex; align-items:center; gap:16px; margin-bottom:12px;">
              <span class="icon-main" style="color:var(--ai-purple); font-size:32px;">auto_awesome</span>
              <div style="font-size:18px; font-weight:900;">AI 领航员</div>
            </div>
            ${this._renderAiStatus()}
          </div>
        </div>

        <!-- 2. 顶栏：状态显示 (Clock & Weather) -->
        <div class="topbar">
          <div style="display:flex; align-items:center; gap:24px;">
            <clock-widget></clock-widget>
            <div style="width:1px; height:24px; background:var(--t-divider);"></div>
            <weather-widget></weather-widget>
          </div>
          
          <div class="status-group" style="display:flex; align-items:center; gap:16px;">
            <div class="status-item">
              <span class="status-label">今日</span>
              <span class="status-value">${this._formatTodayEnergyKwh(this.energyStats)}</span>
            </div>
            <!-- 主题切换按钮 -->
            <button
              @click="${()=>this._toggleTheme()}"
              title="${this.theme==="dark"?"切换浅色模式":"切换深色模式"}"
              style="
                width:36px; height:36px; border-radius:50%;
                border:1px solid var(--t-input-border);
                background:var(--t-input-bg);
                color:var(--t-text-sec);
                display:flex; align-items:center; justify-content:center;
                cursor:pointer; font-family:'Material Symbols Outlined';
                font-size:20px; transition:all 0.3s;
              "
            >${this.theme==="dark"?"light_mode":"dark_mode"}</button>
          </div>
        </div>

        <!-- 3. 主区域：分房间视图 -->
        <div class="main">
          <div class="room-content" style="padding-bottom: 0;">
            <!-- 房间切换选项卡 (ORB Style) -->
            <div class="room-tabs">
              ${this.rooms.map(i=>p`
                <div 
                  class="room-tab ${this.activeRoomId===i.id?"active":""}"
                  @click="${()=>this.activeRoomId=i.id}"
                >${i.name}</div>
              `)}
            </div>
          </div>
          ${this._renderEnvironmentInsights()}
          <owner-questions .read=${i=>this._fetchGatewayJson(i)} .send=${(i,t)=>this._postGatewayJson(i,t)} .announce=${(i,t)=>this._announceOwnerQuestion(i,t)} .onPendingChanged=${i=>{var t;return(t=this._voicePipeline)==null?void 0:t.retainOwnerQuestions(i)}}></owner-questions>
          ${this._renderActiveRoomView()}
        </div>

        <!-- 4. 底栏：语音交互 -->
        <div class="voice">
          <div class="voice-interactive-zone">
            <voice-bar 
              .isRecording="${this.isRecording}" 
              .status="${this.pipelineStage}"
              .text="${this.voiceText}"
              .waveData="${this.waveData}"
              @toggle-voice="${this._toggleVoice}"
            ></voice-bar>
          </div>
          <!-- 免唤醒模式开关 -->
          <button
            class="always-on-btn ${this.alwaysOnEnabled?"active":""}"
            @click="${this._toggleAlwaysOn}"
            title="${this.alwaysOnEnabled?"关闭免唤醒模式":"开启免唤醒模式"}"
          >
            <span class="icon-main">${this.alwaysOnEnabled?"hearing":"hearing_disabled"}</span>
          </button>
        </div>

          ${gr(this.actionNotice)}

          <!-- AI Reply Overlay (Ambient) -->
          ${mr(this.voiceReply)}
        </div>

        <!-- 5. 关键视觉事件大图弹出 (Critical Event Overlay) -->
        ${vr(this.criticalEvent,this.gatewayBase,()=>this.criticalEvent=null)}

        ${_r(this.pendingDeviceControlConfirmation,this.isConfirmingDeviceControl,i=>this._riskLabel(i),i=>this._deviceLabel(i),i=>this._actionDescription(i),()=>this._dismissPendingDeviceControlConfirmation(),()=>this._confirmPendingDeviceControl())}

        <!-- 6. 设备深度控制面板 (Detail Overlay) -->
        ${br(this.activeDetailEntity,()=>this.activeDetailEntity=null)}
      </div>
    `:p`<div style="display:flex; height:100vh; align-items:center; justify-content:center;">正在连接...</div>`}};D.styles=[L,N`
    ${ds}
    /* ═══════════════════════════════════════════
       深色主题（默认）
    ═══════════════════════════════════════════ */
    :host {
      display: block;
      height: 100vh; width: 100vw;
      font-family: 'HarmonyOS Sans SC', 'Inter', system-ui, sans-serif;
      overflow: hidden;
      /* PAD 布局尺寸 */
      --sidebar-width: 280px;
      --topbar-height: 72px;
      --voicebar-height: 56px;

      /* ── 深色主题色板 ── */
      --t-bg: #080B12;
      --t-bg-grad1: rgba(179, 136, 255, 0.07);
      --t-bg-grad2: rgba(0, 229, 255, 0.05);
      --t-sidebar: rgba(0, 0, 0, 0.18);
      --t-topbar: rgba(8, 11, 18, 0.6);
      --t-voicebar: rgba(8, 11, 18, 0.7);
      --t-card: rgba(255, 255, 255, 0.06);
      --t-card-border: rgba(255, 255, 255, 0.09);
      --t-card-hover: rgba(255, 255, 255, 0.09);
      --t-card-on: rgba(92, 219, 149, 0.13);
      --t-card-on-border: rgba(92, 219, 149, 0.40);
      --t-card-on-glow: rgba(92, 219, 149, 0.20);
      --t-text: #F0F2F5;
      --t-text-sec: rgba(240, 242, 245, 0.55);
      --t-text-hint: rgba(240, 242, 245, 0.30);
      --t-divider: rgba(255, 255, 255, 0.07);
      --t-input-bg: rgba(255, 255, 255, 0.06);
      --t-input-border: rgba(255, 255, 255, 0.10);
      --t-track: rgba(255, 255, 255, 0.08);
      --t-toggle-off: rgba(255, 255, 255, 0.08);
      --t-toggle-off-border: rgba(255, 255, 255, 0.06);
      --t-nav-item: rgba(255, 255, 255, 0.03);
      --t-nav-border: rgba(255, 255, 255, 0.05);
      --t-detail-bg: rgba(10, 12, 20, 0.96);
      --t-detail-card: rgba(255, 255, 255, 0.05);

      /* ── 品牌色 ── */
      --glass-primary: #7AB8FF;
      --glass-primary-glow: rgba(122, 184, 255, 0.35);
      --glass-bg: var(--t-card);
      --glass-border: var(--t-card-border);
      --ai-purple: #B388FF;
      --ai-cyan: #00E5FF;
      /* ── 旧变量别名（兼容各子组件） ── */
      --glass-on-surface: var(--t-text);
      --glass-on-surface-secondary: var(--t-text-sec);
      --glass-ai: var(--ai-purple);
      --glass-info: var(--glass-primary);
      --glass-error: #f85149;
      --glass-error-glow: rgba(248, 81, 73, 0.4);

      /* ── 应用 ── */
      background: var(--t-bg);
      background-image:
        radial-gradient(circle at 12% 20%, var(--t-bg-grad1) 0%, transparent 42%),
        radial-gradient(circle at 88% 82%, var(--t-bg-grad2) 0%, transparent 42%);
      color: var(--t-text);
    }

    /* ═══════════════════════════════════════════
       浅色主题
    ═══════════════════════════════════════════ */
    :host(.theme-light) {
      --t-bg: #EEF1F8;
      --t-bg-grad1: rgba(99, 102, 241, 0.06);
      --t-bg-grad2: rgba(14, 165, 233, 0.05);
      --t-sidebar: rgba(255, 255, 255, 0.88);
      --t-topbar: rgba(238, 241, 248, 0.85);
      --t-voicebar: rgba(255, 255, 255, 0.90);
      --t-card: rgba(255, 255, 255, 0.78);
      --t-card-border: rgba(0, 0, 0, 0.06);
      --t-card-hover: rgba(255, 255, 255, 0.96);
      --t-card-on: rgba(22, 163, 74, 0.10);
      --t-card-on-border: rgba(22, 163, 74, 0.32);
      --t-card-on-glow: rgba(22, 163, 74, 0.12);
      --t-text: #1A1D26;
      --t-text-sec: rgba(26, 29, 38, 0.55);
      --t-text-hint: rgba(26, 29, 38, 0.32);
      --t-divider: rgba(0, 0, 0, 0.07);
      --t-input-bg: rgba(0, 0, 0, 0.04);
      --t-input-border: rgba(0, 0, 0, 0.09);
      --t-track: rgba(0, 0, 0, 0.09);
      --t-toggle-off: rgba(0, 0, 0, 0.09);
      --t-toggle-off-border: rgba(0, 0, 0, 0.07);
      --t-nav-item: rgba(0, 0, 0, 0.04);
      --t-nav-border: rgba(0, 0, 0, 0.06);
      --t-detail-bg: rgba(238, 241, 248, 0.97);
      --t-detail-card: rgba(255, 255, 255, 0.80);

      --glass-primary: #5B6CF9;
      --glass-primary-glow: rgba(91, 108, 249, 0.25);
      --glass-bg: var(--t-card);
      --glass-border: var(--t-card-border);
      --ai-purple: #7C4DFF;
      --ai-cyan: #0EA5E9;
      /* ── 旧变量别名 ── */
      --glass-on-surface: var(--t-text);
      --glass-on-surface-secondary: var(--t-text-sec);
      --glass-ai: var(--ai-purple);
      --glass-info: var(--glass-primary);
      --glass-error: #f85149;
      --glass-error-glow: rgba(248, 81, 73, 0.4);

      background: var(--t-bg);
      background-image:
        radial-gradient(circle at 12% 20%, var(--t-bg-grad1) 0%, transparent 42%),
        radial-gradient(circle at 88% 82%, var(--t-bg-grad2) 0%, transparent 42%);
      color: var(--t-text);
    }

    .container {
      display: grid;
      grid-template-areas:
        "sidebar topbar"
        "sidebar main"
        "sidebar voice";
      grid-template-columns: var(--sidebar-width) 1fr;
      grid-template-rows: var(--topbar-height) 1fr var(--voicebar-height);
      height: 100vh;
      padding: 0;
      gap: 0;
      box-sizing: border-box;
    }

    /* 侧边栏：AI 状态面板 */
    .sidebar {
      grid-area: sidebar;
      display: flex;
      flex-direction: column;
      background: var(--t-sidebar);
      border-right: 1px solid var(--t-divider);
      padding: 24px;
      overflow: hidden;
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
    }

    .ai-brain-module {
      display: flex;
      flex-direction: column;
      gap: 20px;
      height: 100%;
    }

    /* 顶栏 (ORB Style) */
    .topbar {
      grid-area: topbar;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;
      background: var(--t-topbar);
      border-bottom: 1px solid var(--t-divider);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }

    /* 主区域 (ORB Style) */
    .main {
      grid-area: main;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      scrollbar-width: none;
      background: transparent;
    }
    .main::-webkit-scrollbar { display: none; }

    .room-content {
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 40px;
    }

    .insights-strip {
      padding-top: 0;
      padding-bottom: 8px;
      gap: 16px;
    }

    .insights-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(220px, 0.78fr);
      gap: 16px;
    }

    .insight-card {
      min-height: 220px;
      border-radius: 24px;
      padding: 18px;
      background: var(--t-card);
      border: 1px solid var(--t-card-border);
      display: flex;
      flex-direction: column;
      gap: 14px;
      min-width: 0;
      box-sizing: border-box;
    }

    .insight-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-width: 0;
    }

    .insight-title {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--t-text);
      font-size: 13px;
      font-weight: 900;
      min-width: 0;
    }

    .insight-subtitle {
      color: var(--t-text-hint);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }

    .insight-body {
      flex: 1;
      min-height: 0;
    }

    .diagnostic-list {
      display: grid;
      gap: 10px;
      font-size: 12px;
    }

    .diagnostic-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--t-input-bg);
      border: 1px solid var(--t-input-border);
    }

    .diagnostic-label {
      color: var(--t-text-sec);
      font-weight: 700;
    }

    .diagnostic-value {
      color: var(--t-text);
      font-weight: 800;
      text-align: right;
    }

    .room-tabs {
      display: flex;
      gap: 40px;
      margin-bottom: 8px;
      border-bottom: 1px solid var(--t-divider);
    }

    .room-tab {
      font-size: 15px;
      font-weight: 800;
      color: var(--t-text-hint);
      cursor: pointer;
      transition: all 0.3s;
      position: relative;
      padding: 12px 0;
    }

    .room-tab.active {
      color: var(--t-text);
    }

    .room-tab.active::after {
      content: '';
      position: absolute;
      bottom: 0; left: -4px; right: -4px;
      height: 4px;
      background: var(--ai-cyan);
      border-radius: 99px;
      box-shadow: 0 0 15px var(--ai-cyan);
    }

    .category-group {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .section-label {
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: var(--t-text-hint);
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      margin-left: 4px;
    }

    .device-grid-orb {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      grid-auto-rows: 148px;
      gap: 14px;
    }

    .scene-grid-orb {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      grid-auto-rows: 56px; /* 场景按钮横向排布，高度 56px */
      gap: 12px;
    }

    .icon-main { 
      font-family: 'Material Symbols Outlined';
      font-weight: normal;
      font-style: normal;
      font-size: 24px;
      line-height: 1;
      letter-spacing: normal;
      text-transform: none;
      display: inline-block;
      white-space: nowrap;
      word-wrap: normal;
      direction: ltr;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
      font-feature-settings: 'liga';
    }

    .loader {
      width: 20px; height: 20px;
      border: 3px solid rgba(255,255,255,0.1);
      border-top: 3px solid var(--glass-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }

    @keyframes scan {
      0% { transform: translateY(-100%); opacity: 0; }
      50% { opacity: 0.5; }
      100% { transform: translateY(100%); opacity: 0; }
    }

      .scanning-line {
        position: absolute;
        top: 0; left: 0; right: 0; height: 2px;
        background: linear-gradient(90deg, transparent, var(--glass-ai), transparent);
        animation: scan 3s linear infinite;
        z-index: 5;
        pointer-events: none;
      }

      .voice {
      grid-area: voice;
      display: flex;
      align-items: center;
      padding: 0 32px;
      background: var(--t-voicebar);
      border-top: 1px solid var(--t-divider);
      justify-content: space-between;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }

    .voice-interactive-zone {
      flex: 1;
      display: flex;
      align-items: center;
      height: 100%;
    }

    .always-on-btn {
      flex-shrink: 0;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--t-input-border);
      background: var(--t-input-bg);
      color: var(--t-text-sec);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.25s ease;
      margin-left: 12px;
    }
    .always-on-btn .icon-main {
      font-size: 18px;
    }
    .always-on-btn:hover {
      background: rgba(255,255,255,0.12);
      color: rgba(255,255,255,0.8);
    }
    .always-on-btn.active {
      background: linear-gradient(135deg, var(--ai-purple), var(--ai-cyan));
      border-color: transparent;
      color: white;
      box-shadow: 0 0 12px rgba(100, 181, 246, 0.5);
      animation: pulse-ring 2s ease-in-out infinite;
    }
    @keyframes pulse-ring {
      0%, 100% { box-shadow: 0 0 12px rgba(100,181,246,0.5); }
      50% { box-shadow: 0 0 20px rgba(100,181,246,0.9), 0 0 36px rgba(100,181,246,0.3); }
    }

    .action-notice {
      position: absolute;
      right: 28px;
      bottom: calc(var(--voicebar-height) + 22px);
      z-index: 25;
      max-width: min(420px, calc(100vw - 32px));
      padding: 12px 16px;
      border-radius: 16px;
      background: rgba(10, 12, 20, 0.88);
      border: 1px solid rgba(130, 177, 255, 0.32);
      color: var(--t-text);
      box-shadow: 0 16px 48px rgba(0,0,0,0.36);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      font-size: 13px;
      font-weight: 800;
      line-height: 1.45;
      word-break: break-word;
    }

    .action-notice.error {
      border-color: rgba(255, 82, 82, 0.38);
      background: rgba(40, 14, 18, 0.9);
      color: #ffd7d7;
    }

    .action-notice.success {
      border-color: rgba(92, 219, 149, 0.42);
      background: rgba(12, 42, 30, 0.92);
      color: #d7ffe8;
    }

    .action-notice.warning {
      border-color: rgba(255, 193, 7, 0.42);
      background: rgba(48, 35, 8, 0.92);
      color: #fff0bd;
    }

    .receipt-engineering {
      margin-top: 10px;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      font-size: 11px;
      font-weight: 600;
      color: inherit;
    }

    .receipt-engineering summary {
      cursor: pointer;
      font-weight: 800;
    }

    .receipt-engineering dl {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 5px 10px;
      margin: 8px 0 0;
    }

    .receipt-engineering dt { opacity: 0.65; }
    .receipt-engineering dd {
      min-width: 0;
      margin: 0;
      overflow-wrap: anywhere;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }

    /* 关键事件弹窗样式 */
      .critical-overlay {
        position: fixed;
        top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.75);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      }

      .critical-card {
        width: 640px;
        background: var(--t-detail-bg, #0a0c14);
        border: 1px solid rgba(255, 82, 82, 0.3);
        border-radius: 40px;
        padding: 32px;
        box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 60px rgba(255, 82, 82, 0.15);
        animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }

      @keyframes scaleUp {
        from { transform: scale(0.9); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }

      .critical-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
      }

      .critical-btn:active {
        transform: scale(0.96);
      }

    .detail-card {
      width: 520px;
      background: #0a0c14;
      border: 1px solid var(--glass-border);
        border-radius: 40px;
        padding: 32px;
        box-shadow: 0 40px 100px rgba(0,0,0,0.8);
      animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    .confirmation-card {
      width: min(520px, calc(100vw - 40px));
      background: var(--t-detail-bg, #0a0c14);
      border: 1px solid rgba(179, 136, 255, 0.24);
      border-radius: 32px;
      padding: 28px;
      box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 60px rgba(179, 136, 255, 0.12);
      animation: scaleUp 0.3s ease;
    }

    .confirmation-chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(179, 136, 255, 0.12);
      border: 1px solid rgba(179, 136, 255, 0.24);
      color: var(--glass-ai);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.4px;
    }

    .confirmation-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 24px;
    }

    .confirmation-btn {
      min-width: 116px;
      height: 44px;
      border-radius: 14px;
      border: 1px solid var(--t-input-border);
      background: var(--t-input-bg);
      color: var(--t-text);
      font-size: 13px;
      font-weight: 800;
      cursor: pointer;
    }

    .confirmation-btn.primary {
      border-color: rgba(179, 136, 255, 0.34);
      background: linear-gradient(135deg, rgba(179, 136, 255, 0.24), rgba(0, 229, 255, 0.18));
    }

    .confirmation-btn:disabled {
      opacity: 0.5;
      cursor: default;
    }

      .detail-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      @media (max-width: 920px) {
        :host {
          --sidebar-width: 240px;
        }

        .insights-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 760px) {
        :host {
          --topbar-height: auto;
          --voicebar-height: 64px;
          overflow: hidden;
        }

        .container {
          grid-template-areas:
            "topbar"
            "sidebar"
            "main"
            "voice";
          grid-template-columns: minmax(0, 1fr);
          grid-template-rows: auto 180px minmax(0, 1fr) var(--voicebar-height);
          width: 100%;
          min-width: 0;
          overflow: hidden;
        }

        .sidebar {
          padding: 12px 16px;
          border-right: 0;
          border-bottom: 1px solid var(--t-divider);
        }

        .ai-brain-module {
          gap: 10px;
        }

        .topbar {
          align-items: flex-start;
          gap: 10px;
          padding: 10px 16px;
          flex-wrap: wrap;
        }

        .main {
          min-width: 0;
        }

        .room-content {
          padding: 16px;
          gap: 22px;
        }

        .room-tabs {
          gap: 22px;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .room-tabs::-webkit-scrollbar { display: none; }

        .device-grid-orb {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          grid-auto-rows: 132px;
          gap: 10px;
        }

        .scene-grid-orb {
          grid-template-columns: 1fr;
        }

        .insight-card {
          min-height: 196px;
          border-radius: 20px;
          padding: 14px;
        }

        .voice {
          padding: 0 12px;
        }

        .action-notice {
          left: 16px;
          right: 16px;
          bottom: calc(var(--voicebar-height) + 12px);
          max-width: none;
        }

        .critical-card,
        .detail-card {
          width: min(92vw, 520px);
          max-height: 86vh;
          overflow: auto;
          border-radius: 24px;
          padding: 20px;
          box-sizing: border-box;
        }
      }
    `];O([P()],D.prototype,"activeRoomId",2);O([P()],D.prototype,"aiState",2);O([P()],D.prototype,"devices",2);O([P()],D.prototype,"feedState",2);O([P()],D.prototype,"energyStats",2);O([P()],D.prototype,"frigateEvents",2);O([P()],D.prototype,"criticalEvent",2);O([P()],D.prototype,"activeDetailEntity",2);O([P()],D.prototype,"isRecording",2);O([P()],D.prototype,"isConnected",2);O([P()],D.prototype,"isConfiguring",2);O([P()],D.prototype,"connectionError",2);O([P()],D.prototype,"isPairingStep",2);O([P()],D.prototype,"gatewayBase",2);O([P()],D.prototype,"screenToken",2);O([P()],D.prototype,"pairingCode",2);O([P()],D.prototype,"authUrl",2);O([P()],D.prototype,"qrDataUrl",2);O([P()],D.prototype,"isPairing",2);O([P()],D.prototype,"voiceText",2);O([P()],D.prototype,"voiceReply",2);O([P()],D.prototype,"waveData",2);O([P()],D.prototype,"pipelineStage",2);O([P()],D.prototype,"theme",2);O([P()],D.prototype,"actionNotice",2);O([P()],D.prototype,"pendingDeviceControlConfirmation",2);O([P()],D.prototype,"isConfirmingDeviceControl",2);O([P()],D.prototype,"alwaysOnEnabled",2);O([P()],D.prototype,"rooms",2);O([P()],D.prototype,"scenes",2);O([P()],D.prototype,"scenesError",2);O([P()],D.prototype,"probeStatus",2);D=O([z("smart-app-shell")],D);Fe==null||Fe();export{q as A,ft as E,pt as G,pr as V,M as a,p as b,Pn as c,Bt as d,Sn as e,kn as f,Ji as g,En as h,N as i,Cn as j,Ar as k,$n as l,Cr as m,gr as n,_r as o,vr as p,br as q,An as r,xt as s,mr as t,xn as u,L as v,P as w,z as x};
