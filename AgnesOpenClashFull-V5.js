/**
 * AGNES Sub-Store Mihomo profile generator (V5 - Pure IPv4 Architecture).
 *
 * Usage: select the `agnes-openclash` collection as the Mihomo config source,
 * then add this file as a remote JavaScript Script Operator.
 *
 * The collection supplies proxies (including Webshare-Private). This script
 * supplies the established AGNES policy groups, rule providers and rule order.
 *
 * V5 Improvements (Pure IPv4 Architecture, frozen V4 preserved as IPv6/IPv4 dual-stack history):
 * 1. Pure IPv4 rule tree: removes `🛡 IPv6兜底` policy group and redundant `IP-CIDR6` rules (`::1/128`, `fc00::/7`, `fe80::/10`), keeping a single `IP-CIDR6,::/0,REJECT,no-resolve` safety fuse at the bottom.
 * 2. Clean 3-way boundary + Plan A Single-PC Self-Media & CDN Split (`AccountSafe.list?v=9` / `AI.list?v=11`):
 *    - `🔐 自媒体上传`: ONLY matches creator workstation `10.10.10.80` (`AND,((SRC-IP-CIDR,10.10.10.80/32),(RULE-SET,account_safe))`) for self-media main sites, Studio, APIs, and upload endpoints (YouTube, X/Twitter, Instagram, Facebook/Threads) pinned to `Webshare-Private`. Media stream CDNs (`googlevideo.com`, `ytimg.com`, `twimg.com`, `cdninstagram.com`, `fbcdn.net`) and all other household devices bypass `Webshare-Private` and use fast airport nodes (`🌍 国外`).
 *    - `👽 AI`: strictly for AI & Google AI services (Gemini, AI Studio, NotebookLM, Antigravity, OpenAI, Claude, Grok).
 *    - `📱 Google移动服务`: all general Google services (Search, Google Account login, Gmail, Play, FCM).
 * 3. Single-device fine-grained location routing for 10.10.10.6 (`SRC-IP-CIDR,10.10.10.6/32,📍 社交定位`) after AI / AccountSafe.
 * 4. 2026-11-06: Webshare-Private forced to `udp: false` (Webshare SOCKS5 is TCP-only); `AI.list?v=11` drops
 *    Discord and shared SaaS auth/distribution domains; `ADirect.list?v=8` drops over-broad keywords.
 *    DIRECT removed from 🔐 自媒体上传 / 👽 AI / 📱 Google移动服务 / 👯‍♂️ TikTok / 🙋 Telegram.
 * 5. 2026-11-11: Dedicated Creator Profile mixed listener (`0.0.0.0:65531` -> `🔐 自媒体上传` with media CDN
 *    & Google binary offload); `.80` full Google ecosystem unified on `🔐 自媒体上传`; mobile X + Grok unified
 *    on `👽 AI` (`AI.list?v=12`); Turnstile/Arkose/Stripe anti-fraud unified (`AccountSafe.list?v=10`);
 *    Google STUN expanded to `19302-19309` and `LeakTest.list?v=2` moved after `:65531` & `.6`.
 * 6. 2026-11-17: Global overseas payment policy group `💳 海外支付` (`Payment.list?v=2`, default `Webshare-Private`,
 *    no `DIRECT`); cross-list deduplication (`AccountSafe.list?v=11`, `AI.list?v=14`, `ADirect.list?v=10`,
 *    `ForeignExtra.list?v=3`); redundant `📘 GitHub` / `🙋 Telegram` / `📀 音乐` UI groups merged into `🌍 国外`;
 *    all stale `blackmatrix7` `.list` external sets upgraded to daily-built `MetaCubeX/meta-rules-dat` `.mrs`
 *    with strict domain-before-IP (`no-resolve`) separation and `198.18.0.0/16` stale Fake-IP leak fuse.
 * 7. 2026-11-30: Fix Google account split-IP risk control when logging in via AnyTLS home handoff (`IN-PORT,65524`)
 *    or household mobile devices: pin 4 pure Google auth endpoints (`accounts.google.com`, `myaccount.google.com`,
 *    `oauth2.googleapis.com`, `waa-pa.clients6.google.com`) globally to `🔐 自媒体上传` (`Webshare-Private`); extend
 *    `.80` `account_safe`, `google_mobile`, `google_fcm`, `google`, and `google_ip,no-resolve` protection to also cover
 *    AnyTLS handoff (`IN-PORT,65524`); upgrade `AI.list?v=15` (+10 Google AI endpoints including `aicode.googleapis.com`
 *    and `gemini.gstatic.com`).
 * 8. 2026-12-19: Routine audit updates: add `accounts.google.co.jp` to global Google auth pin; offload
 *    `downloads.cursor.com` installer binaries to `🌍 国外` before `agnes_ai`; upgrade `AI.list?v=16` (+21 AI/shield
 *    endpoints incl. `geller-pa`, `robinfrontend-pa`, `captcha-delivery.com`, -7 shadowed sub-lines),
 *    `ADirect.list?v=11` (+`baolemao.com`, -4 NXDOMAIN, -3 migrated/CF zero-hit, -8 shadowed MS sub-lines),
 *    and `Game.list?v=3` (-1 shadowed sub-line).
 * 9. 2026-12-19: Option A — remove leak_test rule-provider & RULE-SET,leak_test,🌍 国外 so unmatched leak-test
 *    domains honestly reflect 🐟 未匹配流量 (DIRECT); use naturally !cn sites (ipleak.net/whoer.net/ip.sb) for
 *    proxy leak checks. LeakTest.list stays archived in repo to prevent 404 on legacy backups.
 * 10. 2026-12-24: Promote Fake-IP leak fuse to top of rules (right after 127.0.0.0/8) and expand to
 *     `IP-CIDR,198.18.0.0/15,REJECT,no-resolve`, pairing with mobile `AgnesMobileSubStore.js` (`198.19.0.1/16`)
 *     so neither stale home `198.18.x.x` nor returning-phone `198.19.x.x` Fake-IPs can match sniffed SNIs
 *     or leak upstream (valid `198.18.x.x` Fake-IPs have DstIP cleared in `preHandleMetadata`).
 */

const AGNES_TEST_URL = "http://captive.apple.com/hotspot-detect.html";
const AGNES_TEST_INTERVAL = 180;
const AGNES_TEST_TIMEOUT = 5000;
const AGNES_TEST_TOLERANCE = 170;
const AGNES_STATIC_PROXY_NAME = "Webshare-Private";
const AGNES_WEBSHARE_DIALER_GROUP = "Webshare-前置";
const AGNES_CREATOR_PC_IP = "10.10.10.80";
const AGNES_TARGET_SPOOF_IP = "10.10.10.6";
const AGNES_CREATOR_LISTENER_NAME = "creator-mixed";
const AGNES_CREATOR_LISTENER_PORT = 65531;
const AGNES_ANYTLS_HANDOFF_PORT = 65524;
const AGNES_HOME_DOMAIN = "lvmoyu.xyz";
// Sub-Store 在订阅上打标记，脚本不认机场名字。
// [主] 只给一年期 v2-1Y。这份订阅不能更换，线路规格更高，始终先用。
// [备] 是可替换的第二条。换订阅时仍打 [备]。整组 [主] 不可用时才转到 [备]。
const AGNES_PRIMARY_MARK = "[主]";
const AGNES_BACKUP_MARK = "[备]";
const AGNES_INFO_NODE = /到期|流量|获取|重置|套餐|剩余|官网|导航/;

const AGNES_URLS = {
  adobe: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/adobe.mrs",
  adobe_activation: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/adobe-activation.mrs",
  lan: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/private.mrs",
  account_safe: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/AccountSafe.list?v=11",
  agnes_ai: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/AI.list?v=16",
  agnes_payment: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/Payment.list?v=2",
  youtube: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/youtube.mrs",
  google_mobile: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/GoogleMobile.list",
  google_fcm: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/googlefcm.mrs",
  google: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/google.mrs",
  google_ip: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geoip/google.mrs",
  game_download: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/category-game-platforms-download.mrs",
  game_download_cn: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/category-game-platforms-download@cn.mrs",
  steam_cn: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/steam@cn.mrs",
  xunlei: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/xunlei.mrs",
  tiktok: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/tiktok.mrs",
  telegram: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/telegram.mrs",
  telegram_ip: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geoip/telegram.mrs",
  spotify: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/spotify.mrs",
  agnes_game: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/Game.list?v=3",
  steam: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/steam.mrs",
  rockstar: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/rockstar.mrs",
  blizzard: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/blizzard.mrs",
  ea: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/ea.mrs",
  github: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/github.mrs",
  agnes_direct: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/ADirect.list?v=11",
  foreign_extra: "https://raw.githubusercontent.com/pk32651/rule-runtime/refs/heads/main/ForeignExtra.list?v=3",
  cncidr: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geoip/cn.mrs",
  apple_cn: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/apple-cn.mrs",
  china_direct: "https://raw.githubusercontent.com/MetaCubeX/meta-rules-dat/refs/heads/meta/geo/geosite/cn.mrs",
};

function agnesUnique(items) {
  return [...new Set(items)];
}

function agnesSelect(name, proxies) {
  const choices = agnesUnique(proxies);
  return {
    name,
    type: "select",
    proxies: choices.length ? choices : ["REJECT"],
  };
}

function agnesUrlTest(name, proxies) {
  const choices = agnesUnique(proxies);
  if (!choices.length) return agnesSelect(name, ["REJECT"]);
  return {
    name,
    type: "url-test",
    proxies: choices,
    url: AGNES_TEST_URL,
    interval: AGNES_TEST_INTERVAL,
    timeout: AGNES_TEST_TIMEOUT,
    tolerance: AGNES_TEST_TOLERANCE,
    lazy: true,
  };
}

function agnesFallback(name, proxies) {
  const choices = agnesUnique(proxies);
  if (!choices.length) return agnesSelect(name, ["REJECT"]);
  return {
    name,
    type: "fallback",
    proxies: choices,
    url: AGNES_TEST_URL,
    interval: AGNES_TEST_INTERVAL,
    timeout: AGNES_TEST_TIMEOUT,
    lazy: true,
  };
}

function agnesRuleProvider(name, behavior = "classical") {
  const url = AGNES_URLS[name];
  const isMrs = url.endsWith(".mrs");
  return {
    type: "http",
    behavior,
    format: isMrs ? "mrs" : "text",
    url,
    path: `./rule_provider/agnes_${name}.${isMrs ? "mrs" : "list"}`,
    interval: 86400,
    // Route GitHub Raw rule-provider updates via HK auto-failover group to avoid CN WAN TLS EOF.
    proxy: "香港-自动",
  };
}

function agnesAppendStatic(choices, staticNames) {
  return agnesUnique([...choices, ...staticNames]);
}

function agnesPrependStatic(choices, staticNames) {
  return agnesUnique([...staticNames, ...choices]);
}

async function main(config = {}) {
  if (!config || typeof config !== "object" || Array.isArray(config)) {
    throw new Error("AGNES: Mihomo config input must be an object");
  }

  const proxies = Array.isArray(config.proxies) ? config.proxies : [];
  if (!proxies.length) {
    throw new Error("AGNES: the selected Sub-Store collection produced no proxies");
  }

  const proxyNames = proxies.map((proxy, index) => {
    if (!proxy || typeof proxy !== "object" || Array.isArray(proxy)) {
      throw new Error(`AGNES: proxy at index ${index} is invalid`);
    }
    if (typeof proxy.name !== "string" || !proxy.name.trim()) {
      throw new Error(`AGNES: proxy at index ${index} has no valid name`);
    }
    return proxy.name;
  });

  if (new Set(proxyNames).size !== proxyNames.length) {
    throw new Error("AGNES: duplicate proxy names are not allowed");
  }

  const staticProxies = proxies.filter(
    (proxy) => proxy.name === AGNES_STATIC_PROXY_NAME,
  );
  if (staticProxies.length !== 1) {
    throw new Error(
      `AGNES: expected exactly one ${AGNES_STATIC_PROXY_NAME} proxy, found ${staticProxies.length}`,
    );
  }
  if (staticProxies[0].type !== "socks5") {
    throw new Error("AGNES: Webshare-Private must be a socks5 proxy");
  }
  // Webshare SOCKS5 is TCP-only (no UDP ASSOCIATE). Declare udp:false so UDP
  // in 🔐 自媒体上传 / 👽 AI fails fast locally instead of a doomed relay attempt.
  staticProxies[0].udp = false;
  staticProxies[0]["dialer-proxy"] = AGNES_WEBSHARE_DIALER_GROUP;

  const staticNames = staticProxies.map((proxy) => proxy.name);
  const regularProxies = proxies.filter(
    (proxy) => proxy.name !== AGNES_STATIC_PROXY_NAME,
  );
  const laneOf = (proxy) => {
    if (proxy.name.startsWith(AGNES_PRIMARY_MARK)) return "primary";
    if (proxy.name.startsWith(AGNES_BACKUP_MARK)) return "backup";
    return "";
  };
  const usable = regularProxies.filter(
    (proxy) => laneOf(proxy) && !AGNES_INFO_NODE.test(proxy.name),
  );
  const namesOf = (lane, pattern) =>
    usable
      .filter((proxy) => laneOf(proxy) === lane)
      .filter((proxy) => !/游戏/.test(proxy.name))
      .filter((proxy) => !pattern || pattern.test(proxy.name))
      .map((proxy) => proxy.name);
  const orderedNames = (pattern) => [
    ...namesOf("primary", pattern),
    ...namesOf("backup", pattern),
  ];
  const regionGroups = [];
  const addAuto = (label, pattern) => {
    const members = [];
    const primary = namesOf("primary", pattern);
    const backup = namesOf("backup", pattern);
    if (primary.length) {
      regionGroups.push(agnesUrlTest(`${label}-主`, primary));
      members.push(`${label}-主`);
    }
    if (backup.length) {
      regionGroups.push(agnesUrlTest(`${label}-备`, backup));
      members.push(`${label}-备`);
    }
    regionGroups.push(
      members.length
        ? agnesFallback(`${label}-自动`, members)
        : agnesSelect(`${label}-自动`, ["REJECT"]),
    );
    return members;
  };
  const hongKongAutoMembers = addAuto("香港", /香港/);
  addAuto("台湾", /台湾/);
  addAuto("日本", /日本/);
  addAuto("新加坡", /新加坡|狮城/);
  addAuto("韩国", /韩国/);
  addAuto("美国", /美国/);
  addAuto("港台日新韩", /香港|台湾|日本|新加坡|狮城|韩国/);
  addAuto("台日新韩", /台湾|日本|新加坡|狮城|韩国/);
  addAuto(
    "其他",
    /英国|德国|南非|意大利|法国|加拿大|墨西哥|印度|越南|俄罗斯|澳大利亚|瑞士|瑞典|智利|荷兰|哥伦比亚|巴西|沙特|西班牙|泰国|土耳其|马来西亚|印度尼西亚|菲律宾/,
  );
  const manualNames = orderedNames(null);

  const groups = [];
  groups.push(
    agnesSelect(AGNES_WEBSHARE_DIALER_GROUP, ["香港-自动", "日本-自动", "DIRECT"]),
  );
  const addBusinessGroup = (name, choices) =>
    groups.push(agnesSelect(name, agnesAppendStatic(choices, staticNames)));
  const addStableGroup = (name, choices) =>
    groups.push(agnesSelect(name, agnesPrependStatic(choices, staticNames)));

  // 2026-11-06: no DIRECT in 🔐 自媒体上传 / 👽 AI (a misclick would expose the home CN IP to
  // accounts) nor in 📱 Google移动服务 / 👯‍♂️ TikTok / 🙋 Telegram (blocked in CN, DIRECT never works).
  addStableGroup("🔐 自媒体上传", [
    "台湾-自动",
    "日本-自动",
    "新加坡-自动",
    "美国-自动",
    "🐸 手动切换",
    "REJECT",
  ]);
  addBusinessGroup("📥 下载流量", [
    "DIRECT",
    "香港-自动",
    "港台日新韩-自动",
    "🐸 手动切换",
    "REJECT",
  ]);
  addStableGroup("👽 AI", [
    "台湾-自动",
    "日本-自动",
    "新加坡-自动",
    "韩国-自动",
    "美国-自动",
    "🐸 手动切换",
    "REJECT",
  ]);
  addStableGroup("💳 海外支付", [
    "美国-自动",
    "日本-自动",
    "台湾-自动",
    "新加坡-自动",
    "香港-自动",
    "🐸 手动切换",
    "REJECT",
  ]);
  addBusinessGroup("📱 Google移动服务", [
    "香港-自动",
    "台湾-自动",
    "日本-自动",
    "新加坡-自动",
    "韩国-自动",
    "美国-自动",
    "港台日新韩-自动",
    "🐸 手动切换",
    "REJECT",
  ]);
  addBusinessGroup("👯‍♂️ TikTok", [
    "台日新韩-自动",
    "台湾-自动",
    "日本-自动",
    "新加坡-自动",
    "韩国-自动",
    "香港-自动",
    "美国-自动",
    "REJECT",
    "🐸 手动切换",
  ]);
  addBusinessGroup("🌍 国外", [
    "香港-自动",
    ...hongKongAutoMembers,
    "台湾-自动",
    "港台日新韩-自动",
    "台日新韩-自动",
    "日本-自动",
    "新加坡-自动",
    "韩国-自动",
    "美国-自动",
    "其他-自动",
    "🐸 手动切换",
    "DIRECT",
    "REJECT",
  ]);
  groups.push(
    agnesSelect("📍 社交定位", [
      "香港-自动",
      ...hongKongAutoMembers,
      "DIRECT",
      "台湾-自动",
      "日本-自动",
      "新加坡-自动",
      "🐸 手动切换",
    ]),
  );

  groups.push(
    agnesSelect("🎮 Game", [
      "香港-自动",
      "DIRECT",
      "港台日新韩-自动",
      "台日新韩-自动",
      "台湾-自动",
      "日本-自动",
      "新加坡-自动",
      "韩国-自动",
      "美国-自动",
      "其他-自动",
      "REJECT",
      "🐸 手动切换",
    ]),
  );
  groups.push(
    agnesSelect("➡️ 国内", [
      "DIRECT",
      "香港-自动",
      "港台日新韩-自动",
      "台日新韩-自动",
      "台湾-自动",
      "日本-自动",
      "新加坡-自动",
      "韩国-自动",
      "美国-自动",
      "其他-自动",
      "REJECT",
      "🐸 手动切换",
    ]),
  );
  addBusinessGroup("🐟 未匹配流量", [
    "DIRECT",
    "🌍 国外",
    "香港-自动",
    ...hongKongAutoMembers,
    "台湾-自动",
    "日本-自动",
    "新加坡-自动",
    "韩国-自动",
    "美国-自动",
    "其他-自动",
    "🐸 手动切换",
    "REJECT",
  ]);

  groups.push(
    ...regionGroups,
    agnesSelect("🐸 手动切换", manualNames),
  );

  const ruleProviders = {};
  for (const [name, url] of Object.entries(AGNES_URLS)) {
    let behavior = "classical";
    if (url.includes("/geo/geoip/")) behavior = "ipcidr";
    else if (url.includes("/geo/geosite/")) behavior = "domain";
    ruleProviders[name] = agnesRuleProvider(name, behavior);
  }

  config.listeners = [
    {
      name: AGNES_CREATOR_LISTENER_NAME,
      type: "mixed",
      port: AGNES_CREATOR_LISTENER_PORT,
      listen: "0.0.0.0",
      udp: true,
    },
  ];
  config.proxies = proxies;
  config["proxy-groups"] = groups;
  config["rule-providers"] = ruleProviders;
  config.rules = [
    // 1. 本地回环、内网私有地址与家庭内网域名（纯 IPv4 最高优先级，保证 :65531 运营窗口访问内网直通）
    "IP-CIDR,127.0.0.0/8,REJECT,no-resolve",
    // 过期未映射的家里 Fake-IP（198.18.0.0/16）与手机端回网残留 Fake-IP（198.19.0.0/16）前置静默 REJECT
    // （有效 Fake-IP 在 preHandleMetadata 已清空 DstIP，不会被 no-resolve 误杀；前置可防 sniffer 绕过漏出）
    "IP-CIDR,198.18.0.0/15,REJECT,no-resolve",
    "IP-CIDR,192.168.0.0/16,➡️ 国内,no-resolve",
    "IP-CIDR,10.0.0.0/8,➡️ 国内,no-resolve",
    "IP-CIDR,172.16.0.0/12,➡️ 国内,no-resolve",
    "IP-CIDR,100.64.0.0/10,➡️ 国内,no-resolve",
    "IP-CIDR,169.254.0.0/16,➡️ 国内,no-resolve",
    "RULE-SET,adobe,REJECT",
    "RULE-SET,adobe_activation,REJECT",
    "RULE-SET,lan,➡️ 国内",
    `DOMAIN-SUFFIX,${AGNES_HOME_DOMAIN},➡️ 国内`,

    // 1.5 WebRTC STUN 前置防护与任意电脑「运营浏览器 Profile」专属端口 (:65531) 100% 闭环隔离
    // Google STUN (UDP 19302-19309) 必须在 Google IP 规则集前全局拒绝，防止 WebRTC 借 Google CIDR 暴露日常香港出口
    "AND,((NETWORK,udp),(DST-PORT,19302-19309)),REJECT",
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(NETWORK,udp),(DST-PORT,3478)),REJECT`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(NETWORK,udp),(DST-PORT,5349)),REJECT`,
    // 专属端口内剥离纯观看音视频/图片流 CDN 与 Google 软件大包走高速机场，其余 100% 流量锁入 🔐 自媒体上传
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,googlevideo.com)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,ytimg.com)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,twimg.com)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,twvid.com)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,cdninstagram.com)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,fbcdn.net)),🌍 国外`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN,dl.google.com)),📱 Google移动服务`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN,dl-ssl.google.com)),📱 Google移动服务`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,gvt1.com)),📱 Google移动服务`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,gvt2.com)),📱 Google移动服务`,
    `AND,((IN-PORT,${AGNES_CREATOR_LISTENER_PORT}),(DOMAIN-SUFFIX,gvt3.com)),📱 Google移动服务`,
    `IN-PORT,${AGNES_CREATOR_LISTENER_PORT},🔐 自媒体上传`,

    // 2. 全屋 Google 纯登录鉴权统一出口（每次仅几 KB，消除手机/公司电脑 AnyTLS/家里 .80 跨 IP 分裂风控）
    "DOMAIN,accounts.google.com,🔐 自媒体上传",
    "DOMAIN,accounts.google.co.jp,🔐 自媒体上传",
    "DOMAIN,myaccount.google.com,🔐 自媒体上传",
    "DOMAIN,oauth2.googleapis.com,🔐 自媒体上传",
    "DOMAIN,waa-pa.clients6.google.com,🔐 自媒体上传",

    // 2.5 透明网关：单机自媒体上传（.80 创作者后台/上传 + AnyTLS 回家 :65524）与全屋 AI、海外支付（全屋 + AnyTLS 统一静态出口防风控）
    // 剥离 Cursor 安装包大流量下载走高速机场，主站与 API 仍锁 👽 AI (Webshare-Private)
    "DOMAIN,downloads.cursor.com,🌍 国外",
    `AND,((OR,((SRC-IP-CIDR,${AGNES_CREATOR_PC_IP}/32),(IN-PORT,${AGNES_ANYTLS_HANDOFF_PORT}))),(RULE-SET,account_safe)),🔐 自媒体上传`,
    "RULE-SET,agnes_ai,👽 AI",
    "RULE-SET,agnes_payment,💳 海外支付",

    // 3. 单设备专属（10.10.10.6）：保住内网与 AI 并前置拦截 STUN 后，其余流量一行接管进入社交定位
    `AND,((SRC-IP-CIDR,${AGNES_TARGET_SPOOF_IP}/32),(NETWORK,udp),(DST-PORT,3478)),REJECT`,
    `AND,((SRC-IP-CIDR,${AGNES_TARGET_SPOOF_IP}/32),(NETWORK,udp),(DST-PORT,5349)),REJECT`,
    `SRC-IP-CIDR,${AGNES_TARGET_SPOOF_IP}/32,📍 社交定位`,

    // 4. 自定义强制直连白名单（保护全屋其他设备的 snssdk.com 等国内业务不被海外规则误杀）
    "RULE-SET,agnes_direct,➡️ 国内",

    // 5. YouTube 媒体流、.80 Google 全家桶同出口统一（剥离软件更新大包）与全屋海外应用服务
    "RULE-SET,youtube,🌍 国外",
    "DOMAIN,dl.google.com,📱 Google移动服务",
    "DOMAIN,dl-ssl.google.com,📱 Google移动服务",
    "DOMAIN-SUFFIX,gvt1.com,📱 Google移动服务",
    "DOMAIN-SUFFIX,gvt2.com,📱 Google移动服务",
    "DOMAIN-SUFFIX,gvt3.com,📱 Google移动服务",
    `AND,((OR,((SRC-IP-CIDR,${AGNES_CREATOR_PC_IP}/32),(IN-PORT,${AGNES_ANYTLS_HANDOFF_PORT}))),(RULE-SET,google_mobile)),🔐 自媒体上传`,
    `AND,((OR,((SRC-IP-CIDR,${AGNES_CREATOR_PC_IP}/32),(IN-PORT,${AGNES_ANYTLS_HANDOFF_PORT}))),(RULE-SET,google_fcm)),🔐 自媒体上传`,
    `AND,((OR,((SRC-IP-CIDR,${AGNES_CREATOR_PC_IP}/32),(IN-PORT,${AGNES_ANYTLS_HANDOFF_PORT}))),(RULE-SET,google)),🔐 自媒体上传`,
    "RULE-SET,google_mobile,📱 Google移动服务",
    "RULE-SET,google_fcm,📱 Google移动服务",
    "RULE-SET,google,📱 Google移动服务",
    "RULE-SET,tiktok,👯‍♂️ TikTok",
    "RULE-SET,telegram,🌍 国外",
    "RULE-SET,spotify,🌍 国外",
    "RULE-SET,github,🌍 国外",

    // 6. 大流量下载（早于国内大盘，使 SteamCN/网盘/迅雷/海外游戏更新统一归入下载组观测与控制，默认 DIRECT）
    "RULE-SET,game_download,📥 下载流量",
    "RULE-SET,game_download_cn,📥 下载流量",
    "RULE-SET,steam_cn,📥 下载流量",
    "RULE-SET,xunlei,📥 下载流量",
    "DOMAIN-SUFFIX,pan.baidu.com,📥 下载流量",
    "DOMAIN-SUFFIX,baidupcs.com,📥 下载流量",
    "DOMAIN-SUFFIX,pcs.baidu.com,📥 下载流量",
    "GEOSITE,category-public-tracker,📥 下载流量",

    // 7. 国内域名大盘快速旁路（纯域名 .mrs 二进制基数树，不触发本地 DNS 解析）
    "RULE-SET,apple_cn,➡️ 国内",
    "RULE-SET,china_direct,➡️ 国内",

    // 8. 游戏平台联机与商店分流（纯域名匹配优先于 IP 规则，遵循 Sukka 域名优先原则）
    "RULE-SET,agnes_game,🎮 Game",
    "RULE-SET,steam,🎮 Game",
    "RULE-SET,rockstar,🎮 Game",
    "RULE-SET,blizzard,🎮 Game",
    "RULE-SET,ea,🎮 Game",

    // 9. 海外兜底域名与纯 IP 规则层（所有 IP 规则置于域名规则之后并强制加 no-resolve，兜住电报 MTProto 与 FCM 纯 IP 连接）
    "AND,((NETWORK,udp),(DST-PORT,3478)),REJECT",
    "AND,((NETWORK,udp),(DST-PORT,5349)),REJECT",
    "RULE-SET,foreign_extra,🌍 国外",
    "GEOSITE,geolocation-!cn,🌍 国外",
    "RULE-SET,telegram_ip,🌍 国外,no-resolve",
    `AND,((OR,((SRC-IP-CIDR,${AGNES_CREATOR_PC_IP}/32),(IN-PORT,${AGNES_ANYTLS_HANDOFF_PORT}))),(RULE-SET,google_ip,no-resolve)),🔐 自媒体上传`,
    "RULE-SET,google_ip,📱 Google移动服务,no-resolve",
    "RULE-SET,cncidr,➡️ 国内,no-resolve",
    "GEOIP,CN,➡️ 国内,no-resolve",
    // 残余 IPv6 静默 REJECT，防止直出 WAN 泄露
    "IP-CIDR6,::/0,REJECT,no-resolve",
    "DST-PORT,80,🐟 未匹配流量",
    "DST-PORT,443,🐟 未匹配流量",
    "MATCH,DIRECT",
  ];

  return config;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { main };
}
