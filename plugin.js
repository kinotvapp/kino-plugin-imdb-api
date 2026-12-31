// src/data/operations.js
var operations_default = { "NameOverviewQuery": 'query NameOverviewQuery($nConst: ID!, $limit: Int!, $professionsLimit: Int! = 3 , $knownForLimit: Int! = 1 , $creditedRoleLimit: Int! = 3 , $isRedux: Boolean! = false ) { name(id: $nConst) { __typename ...NameBase ...NameKnownForV1V2Fragment professions(limit: $professionsLimit) { __typename ...NameProfessionFragment } primaryProfessions @include(if: $isRedux) { __typename ...Profession } height { measurement { value unit } displayableProperty { value { plainText } } } bio { id text { plainText } } akas(first: 1) { total edges { node { text } } } birthDate { __typename ...DisplayableDate } birthLocation { __typename ...DisplayableLocation } birthName { text } children: relations(first: 1, filter: { relationshipTypes: [CHILDREN] } ) { edges { node { __typename ...NameRelationFragment } } } deathStatus deathDate { __typename ...DisplayableDate } deathLocation { __typename ...DisplayableLocation } deathCause { __typename text ...HasDisplayablePropertyPlainText } spouses { __typename ...Spouse } officialLinks: externalLinks(first: $limit, filter: { categories: ["official"] } ) { edges { node { __typename ...OfficialLinkFragment } } } parents: relations(first: 1, filter: { relationshipTypes: [PARENTS] } ) { edges { node { __typename ...NameRelationFragment } } } relatives: relations(first: 1, filter: { relationshipTypes: [OTHERS] } ) { edges { node { __typename ...NameRelationFragment } } } otherWorks(first: 1) { edges { node { text { plainText } } } } publicityListings(first: 0) { total } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCharacterFragment on Character { name }  fragment NameKnownForFragment on NameKnownForConnection { edges { node { title { __typename ...TitleBase ratingsSummary { aggregateRating } } credit { __typename category { id text } ... on Cast { characters { __typename ...TitleCharacterFragment } } } } } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }  fragment EpisodeCreditsFragment on EpisodeCreditConnection { total yearRange { __typename ...YearRangeFragment } }  fragment CreditCategoryFragment on CreditedRole { category { id categoryId text } }  fragment NameCreditV2Fragment on CreditV2 { title { __typename ...TitleBase ratingsSummary { aggregateRating } productionStatus { __typename ...TitleProductionStatus } } episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } creditedRoles(first: $creditedRoleLimit) { edges { node { __typename text attributes { text } ...CreditCategoryFragment episodeCredits(first: 0) { __typename ...EpisodeCreditsFragment } characters(first: 3) { total edges { node { name } } } } } } }  fragment KnownForV2Fragment on KnownForV2 { credits { __typename ...NameCreditV2Fragment } }  fragment NameKnownForV2Fragment on Name { knownForV2(limit: $knownForLimit, modePreset: KNOWN_FOR_WITH_CATEGORY_AGGREGATION) { __typename ...KnownForV2Fragment } }  fragment NameKnownForV1V2Fragment on Name { __typename knownFor(first: $knownForLimit) @include(if: $isRedux) { __typename ...NameKnownForFragment } ...NameKnownForV2Fragment }  fragment NameProfessionFragment on NameProfession { id profession { id text } }  fragment Profession on PrimaryProfession { category { id text } profession { id text } }  fragment DisplayablePlainText on DisplayableProperty { value { id: plainText plainText } }  fragment HasDisplayablePropertyPlainText on HasDisplayableProperty { displayableProperty { __typename ...DisplayablePlainText } }  fragment DisplayableDate on DisplayableDate { __typename date dateComponents { year partialYear month day isBCE isApproximate } ...HasDisplayablePropertyPlainText }  fragment DisplayableLocation on DisplayableLocation { __typename text ...HasDisplayablePropertyPlainText }  fragment NameRelationFragment on NameRelation { relationName { nameText name { __typename ...NameBase } } relationshipType { id text } }  fragment LocalizedDisplayableConcept on LocalizedDisplayableConcept { id text }  fragment DisplayableDateMinimal on DisplayableDate { displayableProperty { __typename ...DisplayablePlainText } }  fragment Spouse on NameSpouse { spouse { asMarkdown { plainText } name { __typename ...NameBase } } attributes { __typename ...LocalizedDisplayableConcept } current timeRange { fromDate { __typename ...DisplayableDateMinimal } toDate { __typename ...DisplayableDateMinimal } displayableProperty { __typename ...DisplayablePlainText } } }  fragment DisplayableCountry on DisplayableCountry { id text }  fragment OfficialLinkFragment on ExternalLink { url label externalLinkRegion { __typename ...DisplayableCountry } }', "TitleImagesQuery": "query TitleImagesQuery($tConst: ID!, $limit: Int!, $after: ID, $filter: ImagesFilter) { title(id: $tConst) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } isAdult productionStatus { __typename ...TitleProductionStatus } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }  fragment TitleProductionStatus on ProductionStatusDetails { announcements { comment { text } date } currentProductionStage { id text } productionStatusHistory { comment { text } date status { id text } } }", "NameImagesQuery": "query NameImagesQuery($id: ID!, $limit: Int!, $after: ID, $filter: NameImagesFilter) { name(id: $id) { id images(first: $limit, after: $after, filter: $filter) { __typename ...Images } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment ImageFull on Image { __typename ...ImageBase type caption { plainText } copyright createdBy source { text attributionUrl banner { imageUrl url width height attributionUrl } } names { __typename ...NameBase akas(first: 25) { edges { node { text } } } } titles { __typename ...TitleBase } countries { id text } languages { id text } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment Images on ImageConnection { total edges { position node { __typename ...ImageFull } } isPaginationDirty pageInfo { __typename ...PageInfo } }", "VideoPlaybackQuery": 'query VideoPlaybackQuery($id: ID!, $videoAdParametersApp: VideoAdParametersApp!, $showPreRoll: Boolean!, $includeCaptions: Boolean!, $includeRelatedNames: Boolean = false ) { video(id: $id) { __typename ...VideoPlaybackFragment } }  fragment LocalizedStringFragment on LocalizedString { language value }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment TitleCertificate on Certificate { id rating ratingsBody { id text } ratingReason country { id } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment VideoPlaybackURLFragment on PlaybackURL { url videoDefinition videoMimeType displayName { __typename ...LocalizedStringFragment } metricDimensions { name value } }  fragment ThumbnailBase on Thumbnail { url height width }  fragment VideoBaseFragment on Video { id name { language value } createdDate description { __typename ...LocalizedStringFragment } contentType { id displayName { __typename ...LocalizedStringFragment } } isMature primaryTitle { __typename ...TitleBase certificate { __typename ...TitleCertificate } ratingsSummary { aggregateRating } principalCreditsV2(filter: { mode: "TOP_CAST" } ) { credits(limit: 4) { name { __typename ...NameBase } } } } playbackURLs { __typename ...VideoPlaybackURLFragment } previewURLs { __typename ...VideoPlaybackURLFragment } runtime { value } thumbnail { __typename ...ThumbnailBase } videoDimensions { appearance aspectRatio } }  fragment VideoRelatedNamesFragment on Video { relatedNames(first: 4) @include(if: $includeRelatedNames) { edges { node { __typename ...NameBase } } } }  fragment VideoPlaybackFragment on Video { __typename ...VideoBaseFragment ...VideoRelatedNamesFragment appVideoAdRequest(adParameters: $videoAdParametersApp) @include(if: $showPreRoll) { requestBody requestUrl } timedTextTracks @include(if: $includeCaptions) { url language displayName { __typename ...LocalizedStringFragment } refTagFragment } }', "TitleWatchOptionsByCategoryQuery": "query TitleWatchOptionsByCategoryQuery($tconst: ID!, $platformLinkFormatId: PlatformLinkFormatId!, $platformId: PlatformId!, $watchLocation: WatchOptionsLocation) { title(id: $tconst) { __typename ...TitleBase ...WatchOptionsByCategoryFragment } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }  fragment MediaServiceImageBase on MediaServiceImage { url height width }  fragment WatchProviderFragment on WatchProvider { id watchOptionCategoryType description { value } name { value } refTagFragment logos { icon { __typename ...MediaServiceImageBase } slate { __typename ...MediaServiceImageBase } } isPopular isSupported(platform: $platformId) }  fragment WatchOptionFragment on WatchOption { provider { __typename ...WatchProviderFragment } title { value } link(platform: $platformLinkFormatId) description { value } shortDescription { value } }  fragment WatchOptionsByCategoryFragment on Title { watchOptionsByCategory(location: $watchLocation) { categorizedWatchOptionsList { categoryName { value } watchOptions { __typename ...WatchOptionFragment } } } }", "FullCastAndCrewQuery": "query FullCastAndCrewQuery($id: ID!, $limit: Int!, $after: ID, $labelLimit: Int = 5 ) { title(id: $id) { credits(first: $limit, after: $after) { pageInfo { __typename ...PageInfo } total edges { node { __typename category { id text } name { __typename ...NameBase } title { __typename ...TitleBase } ... on Cast { attributes { id text } characters(limit: $labelLimit) { name } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } ... on Crew { attributes { id text } jobs { id text } episodeCredits(first: $labelLimit) { yearRange { __typename ...YearRangeFragment } total } } } } } } }  fragment PageInfo on PageInfo { hasPreviousPage hasNextPage startCursor endCursor }  fragment ImageBase on Image { id url height width createdOn { date } }  fragment NameBase on Name { id nameText { text } primaryImage { __typename ...ImageBase } }  fragment TitleTextDataFragment on Title { ignoreUseGetUserPreferredTitleTxt: titleText { text isOriginalTitle } ignoreUseGetUserPreferredTitleOrig: originalTitleText { text isOriginalTitle } }  fragment YearRangeFragment on YearRange { startYear: year endYear }  fragment TitleReleaseDate on ReleaseDate { month day year country { id text } attributes { id text } displayableProperty { qualifiersInMarkdownList { expandedMarkdown } } }  fragment LocalizedWideReleaseDateFragment on Title { releaseDate { __typename ...TitleReleaseDate } }  fragment TitleTypeFragment on TitleType { id text categories { id text value } canHaveEpisodes isEpisode isSeries displayableProperty { value { plainText } } }  fragment TitleBase on Title { __typename id ...TitleTextDataFragment releaseYear { __typename ...YearRangeFragment } ...LocalizedWideReleaseDateFragment titleType { __typename ...TitleTypeFragment } primaryImage { __typename ...ImageBase } }" };

// src/data/examples.js
var examples_default = { "NameOverviewQuery": { "nConst": "nm0000206", "limit": 5 }, "TitleImagesQuery": { "tConst": "tt1160419", "limit": 25 }, "NameImagesQuery": { "id": "nm0000206", "limit": 5 }, "VideoPlaybackQuery": { "id": "vi2555431705", "videoAdParametersApp": { "adParameters": {}, "deviceParameters": { "deviceInfo": { "make": "", "model": "", "os": "" } } }, "showPreRoll": false, "includeCaptions": false }, "TitleWatchOptionsByCategoryQuery": { "tconst": "tt0133093", "platformLinkFormatId": "ANDROID", "platformId": "ANDROID" }, "FullCastAndCrewQuery": { "id": "tt0133093", "limit": 5 } };

// src/net.js
var GRAPHQL = "https://caching.graphql.imdb.com/";
var APP_VERSION = "9.3.8.109380300";
var UNAVAILABLE = "IMDb no respondi\xF3. Prueba de nuevo en un momento.";
var unavailable = (detail) => kino.error("unavailable", detail, { userMessage: UNAVAILABLE });
var digits = (n) => String(Math.floor(Math.random() * 9 * 10 ** (n - 1)) + 10 ** (n - 1));
function sessionId() {
  let id = kino.storage.get("imdb.sessionId");
  if (!id) {
    id = `${digits(3)}-${digits(7)}-${digits(7)}`;
    kino.storage.set("imdb.sessionId", id);
  }
  return id;
}
function dataLang(asked = kino.lang) {
  const l = kino.config.get("language");
  if (l === "es" || l === "en") return l;
  return String(asked || "es").toLowerCase().startsWith("en") ? "en" : "es";
}
function headers(country, language) {
  return {
    "x-imdb-client-name": "imdb-app-android",
    "x-imdb-client-version": APP_VERSION,
    "x-imdb-user-language": language || (dataLang() === "en" ? "en-US" : "es-ES"),
    "x-imdb-user-country": country || kino.config.get("country") || "US",
    "content-type": "application/json",
    "x-amzn-sessionid": sessionId()
  };
}
async function getJson(url, init) {
  let res;
  try {
    res = await kino.fetch(url, { timeoutMs: 15e3, ...init });
  } catch (e) {
    throw unavailable(`fetch failed: ${e && e.message}`);
  }
  let json = null;
  try {
    json = res.json();
  } catch (_) {
  }
  if (!res.ok && !(json && json.data)) throw unavailable(`HTTP ${res.status}`);
  return json;
}
async function gql(query, variables = {}, { timeoutMs, country, language } = {}) {
  const json = await getJson(GRAPHQL, { method: "POST", headers: headers(country, language), body: { json: { query, variables } }, ...timeoutMs ? { timeoutMs } : {} });
  if (json && json.errors) kino.log("imdb graphql errors", JSON.stringify(json.errors).slice(0, 500));
  if (!json || !json.data) throw unavailable("no data");
  return json.data;
}
async function op(name, variables = {}, opts) {
  if (!Object.prototype.hasOwnProperty.call(operations_default, name)) {
    throw kino.error("not_found", `unknown operation ${name}`, { userMessage: "Esa consulta no existe." });
  }
  return gql(operations_default[name], variables, opts);
}
async function suggest(q, opts = {}) {
  const url = `https://v3.sg.media-imdb.com/suggestion/a/${encodeURIComponent(String(q).trim())}.json?showOriginalTitles=0`;
  const json = await getJson(url, { headers: headers(), ...opts.timeoutMs ? { timeoutMs: opts.timeoutMs } : {} });
  return (json && json.d || []).map((d) => ({
    id: d.id,
    title: d.l,
    year: d.y,
    kind: d.qid,
    image: d.i && d.i.imageUrl,
    stars: d.s
  }));
}
async function cached(key, ttlMs, fn, country) {
  key = `${key}|${dataLang()}|${country || kino.config.get("country") || "US"}`;
  const hit = stored(key);
  if (hit !== void 0) return hit;
  const value = await fn();
  if (value !== void 0) store(key, value, ttlMs);
  return value;
}
function stored(key) {
  const hit = kino.storage.get(key);
  if (hit != null) {
    try {
      return JSON.parse(hit);
    } catch (_) {
    }
  }
}
function store(key, value, ttlMs) {
  try {
    kino.storage.set(key, JSON.stringify(value), { ttlMs });
  } catch (e) {
    kino.log("imdb cache write failed", key, String(e && e.message));
  }
}

// src/parse.js
var edges = (conn) => (conn?.edges || []).map((e) => e && e.node).filter(Boolean);
var clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== void 0 && v !== null && v !== ""));
function imageUrl(url, width) {
  if (typeof url !== "string" || !/^https?:\/\/m\.media-amazon\.com\/images\/M\//.test(url)) return url;
  return url.replace(/\._V1_.*?(\.\w+)$/, `._V1_QL75_UX${width}_$1`);
}
function titleItem(node) {
  const id = node && node.id;
  const title = (node?.ignoreUseGetUserPreferredTitleTxt || node?.titleText)?.text;
  if (!id || !title) return null;
  const t = node.titleType || {};
  const rs = node.ratingsSummary || {};
  const genres = (node.titleGenres?.genres || node.genres?.genres || []).map((g) => g?.genre?.text || g?.text).filter(Boolean).map((g) => g.slice(0, 30)).slice(0, 5);
  const poster = node.primaryImage?.url && imageUrl(node.primaryImage.url, 300);
  return clean({
    id,
    ref: `title:${id}`,
    title,
    kind: t.canHaveEpisodes || t.id === "tvSeries" || t.id === "tvMiniSeries" ? "series" : "movie",
    year: node.releaseYear?.startYear,
    poster: poster && poster.length <= 2048 ? poster : void 0,
    overview: node.plot?.plotText?.plainText,
    rating: rs.aggregateRating,
    genres: genres.length ? genres : void 0,
    runtimeMinutes: node.runtime?.seconds ? Math.round(node.runtime.seconds / 60) : void 0,
    ids: { imdb: id }
  });
}

// src/video.js
var HLS = "application/x-mpegURL";
var isHls = (p) => /m3u8|mpegurl/i.test(p.videoMimeType || p.mimeType || p.url || "");
var isMp4 = (p) => /mp4/i.test(p.videoMimeType || p.mimeType || "");
var height = (p) => Number((/(\d+)p/.exec(p.videoDefinition || "") || [])[1]) || 0;
var trailerRef = (videoId) => "video:" + videoId;
function pickStream(playbackUrls) {
  const mp4s = (playbackUrls || []).filter((p) => isMp4(p) && height(p) <= 1080).sort((a, b) => height(b) - height(a));
  if (mp4s[0]) return { url: mp4s[0].url, mime: "video/mp4" };
  const h = (playbackUrls || []).find(isHls);
  return h ? { url: h.url, mime: HLS } : void 0;
}
function allSources(playbackUrls) {
  const list = playbackUrls || [];
  const mp4s = list.filter((p) => isMp4(p) && height(p) > 0).sort((a, b) => height(b) - height(a)).map((p) => ({ url: p.url, mime: "video/mp4", height: height(p) }));
  const h = list.find(isHls);
  return (h ? [...mp4s, { url: h.url, mime: HLS }] : mp4s).slice(0, 8);
}
function expiresIn(url, nowMs = Date.now()) {
  const m = /[?&]Expires=(\d+)/.exec(url || "");
  return m ? Math.floor(Number(m[1]) - nowMs / 1e3 - 60) : void 0;
}
var notFound = () => kino.error("not_found", "ref is not a video", { userMessage: "IMDb no tiene la pel\xEDcula: solo informaci\xF3n y tr\xE1ileres." });
async function resolve(ref, opts) {
  const m = /^video:(vi\d+)$/.exec(String(ref));
  if (!m) throw notFound();
  const { video } = await op("VideoPlaybackQuery", { ...examples_default.VideoPlaybackQuery, id: m[1], includeCaptions: true }, opts?.timeoutMs ? { timeoutMs: opts.timeoutMs } : void 0);
  const picked = video && pickStream(video.playbackURLs);
  if (!picked) throw notFound();
  const out = { ...picked, sources: allSources(video.playbackURLs) };
  const exp = expiresIn(picked.url);
  if (exp > 0) out.expiresInSeconds = exp;
  if (video.runtime?.value > 0) out.durationMs = video.runtime.value * 1e3;
  const subtitles = (video.timedTextTracks || []).map((t) => ({ lang: t.language, url: t.url, format: /\.vtt(\?|$)/i.test(t.url) ? "vtt" : /\.srt(\?|$)/i.test(t.url) ? "srt" : void 0 })).filter((s) => s.lang && s.url && s.format);
  if (subtitles.length) out.subtitles = subtitles;
  return out;
}

// src/screen/media.js
var PAGE = 24;
var isName = (p) => p.kind === "name";
var TTL = 30 * 60 * 1e3;
var pageImages = (p, after, opts = {}) => cached(`imdb:media:img:${p.kind}:${p.id}:${after || ""}`, TTL, async () => {
  const d = isName(p) ? (await op("NameImagesQuery", { id: p.id, limit: PAGE, ...after ? { after } : {} }, opts)).name : (await op("TitleImagesQuery", { ...examples_default.TitleImagesQuery, tConst: p.id, limit: PAGE, ...after ? { after } : {} }, opts)).title;
  const c = d?.images;
  return {
    images: edges(c).filter((n) => n.url).map((n) => ({ u: imageUrl(n.url, 800), c: n.caption?.plainText || "" })),
    after: c?.pageInfo?.hasNextPage ? c.pageInfo.endCursor : null
  };
});

// src/watch.js
var clean2 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));
async function watchOptions(tt, { country, timeoutMs } = {}) {
  return cached(`imdb.watch.${tt}`, 6 * 3600 * 1e3, async () => {
    const d = await op("TitleWatchOptionsByCategoryQuery", { tconst: tt, platformLinkFormatId: "ANDROID", platformId: "ANDROID" }, { timeoutMs, country });
    const lists = d?.title?.watchOptionsByCategory?.categorizedWatchOptionsList || [];
    return lists.flatMap((l) => (l.watchOptions || []).map((w) => {
      const provider = w.provider?.name?.value;
      const category = l.categoryName?.value;
      if (!provider || !category) return null;
      return clean2({ provider, category, url: w.link, logo: imageUrl(w.provider.logos?.icon?.url, 96), price: w.shortDescription?.value });
    }).filter(Boolean));
  }, country);
}

// src/credits.js
var clean3 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== ""));
async function fullCastPage(tt, after, { first = 50, timeoutMs } = {}) {
  const d = await op("FullCastAndCrewQuery", { id: tt, limit: first, ...after ? { after } : {} }, { timeoutMs });
  const c = d?.title?.credits;
  if (!c) return null;
  const people = (c.edges || []).map((e) => {
    const n = e && e.node;
    const id = n?.name?.id, name = n?.name?.nameText?.text, job = n?.category?.text;
    if (!id || !name || !job) return null;
    return clean3({ id, name, image: imageUrl(n.name.primaryImage?.url, 200), job, character: n.characters?.[0]?.name, episodes: n.episodeCredits?.total });
  }).filter(Boolean);
  const next = c.pageInfo?.hasNextPage && c.pageInfo.endCursor;
  return { people, ...next ? { next } : {} };
}

// src/door.js
var HALF_DAY = 12 * 3600 * 1e3;
var TIMEOUT = 4500;
var TITLE = `query KinoDoorTitle($id: ID!) { title(id: $id) {
  id titleText { text } originalTitleText { text } releaseYear { year }
  titleType { id canHaveEpisodes } primaryImage { url } plot { plotText { plainText } }
  runtime { seconds } titleGenres { genres(limit: 5) { genre { text } } }
  ratingsSummary { aggregateRating } metacritic { metascore { score } }
  latestTrailer { id name { value } thumbnail { url } }
  cast: principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { id nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
  groups: principalCreditsV2 { credits(limit: 3) { name { id nameText { text } } } }
} }`;
var clean4 = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v != null && v !== "" && !(Array.isArray(v) && !v.length)));
var isSeries = (typeId, canHaveEpisodes) => !!canHaveEpisodes || typeId === "tvSeries" || typeId === "tvMiniSeries";
function assertId(id, re) {
  if (typeof id !== "string" || !re.test(id)) throw kino.error("not_found", `bad id ${id}`, { userMessage: "Ese identificador de IMDb no es v\xE1lido." });
}
async function titleData(id) {
  assertId(id, /^tt\d+$/);
  return cached(`imdb.door.title2.${id}`, HALF_DAY, async () => {
    const data = await gql(TITLE, { id }, { timeoutMs: TIMEOUT });
    const n = data && data.title;
    if (!n) return null;
    const t = n.latestTrailer;
    return {
      title: buildTitle(n),
      cast: buildCast(n),
      trailer: t && t.id ? clean4({ id: t.id, name: t.name?.value, thumbnail: t.thumbnail?.url && imageUrl(t.thumbnail.url, 480) }) : null
    };
  });
}
function buildTitle(n) {
  const title = n.titleText && n.titleText.text;
  if (!n.id || !title) return null;
  const secs = n.runtime && n.runtime.seconds;
  const castIds = new Set((n.cast && n.cast[0] && n.cast[0].credits || []).map((c) => c.name && c.name.id));
  const crew = (n.groups || []).map((g) => g.credits || []).find((cs) => cs.length && !castIds.has(cs[0].name?.id)) || [];
  const img = n.primaryImage && n.primaryImage.url;
  return clean4({
    id: n.id,
    title,
    kind: isSeries(n.titleType && n.titleType.id, n.titleType && n.titleType.canHaveEpisodes) ? "series" : "movie",
    year: n.releaseYear && n.releaseYear.year,
    overview: n.plot && n.plot.plotText && n.plot.plotText.plainText,
    poster: imageUrl(img, 600),
    backdrop: imageUrl(img, 1280),
    genres: (n.titleGenres && n.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    rating: n.ratingsSummary && n.ratingsSummary.aggregateRating,
    metascore: n.metacritic && n.metacritic.metascore && n.metacritic.metascore.score,
    directors: crew.map((c) => c.name.nameText && c.name.nameText.text).filter(Boolean),
    trailerId: n.latestTrailer && n.latestTrailer.id
  });
}
async function proto_imdb_title({ id }) {
  return (await titleData(id))?.title || null;
}
function buildCast(n) {
  const credits = n.cast && n.cast[0] && n.cast[0].credits || [];
  return credits.slice(0, 20).map((c) => {
    const name = c.name && c.name.nameText && c.name.nameText.text;
    if (!name || !c.name.id) return null;
    const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
    return clean4({ id: c.name.id, name, image: imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200), character });
  }).filter(Boolean);
}
async function proto_imdb_cast({ id }) {
  return (await titleData(id))?.cast || [];
}
var SEARCH_KIND = { movie: "movie", tvMovie: "movie", tvSpecial: "movie", short: "movie", tvShort: "movie", tvSeries: "series", tvMiniSeries: "series" };
async function proto_imdb_search({ q, year }) {
  if (!String(q || "").trim()) return [];
  const list = await suggest(q, { timeoutMs: TIMEOUT });
  return list.filter((s) => /^tt\d+$/.test(s.id || "") && s.title && SEARCH_KIND[s.kind] && (year == null || s.year === year)).slice(0, 20).map((s) => clean4({
    id: s.id,
    title: s.title,
    year: s.year,
    kind: SEARCH_KIND[s.kind],
    poster: imageUrl(s.image, 300)
  }));
}
async function proto_imdb_trailer({ id }) {
  const t = (await titleData(id))?.trailer;
  if (!t) return null;
  let stream = {};
  try {
    stream = await resolve(trailerRef(t.id), { timeoutMs: TIMEOUT });
  } catch (e) {
    kino.log("imdb trailer playback failed", String(e && e.message));
  }
  return clean4({
    videoId: t.id,
    ref: trailerRef(t.id),
    origin: "kinotvapp/kino-plugin-imdb",
    name: t.name,
    thumbnail: t.thumbnail,
    url: stream.url,
    mime: stream.mime,
    expiresInSeconds: stream.expiresInSeconds,
    sources: stream.sources,
    subtitles: stream.subtitles
  });
}
async function proto_imdb_images({ id, after }) {
  assertId(id, /^(tt|nm)\d+$/);
  const r = await pageImages({ kind: id.startsWith("nm") ? "name" : "title", id }, after, { timeoutMs: TIMEOUT });
  return { images: r.images.map((i) => clean4({ url: i.u, caption: i.c })), ...r.after ? { next: r.after } : {} };
}
async function proto_imdb_person({ id }) {
  assertId(id, /^nm\d+$/);
  return cached(`imdb.door.person2.${id}`, HALF_DAY, async () => {
    const d = await op("NameOverviewQuery", { nConst: id, limit: 1, professionsLimit: 5, knownForLimit: 8, isRedux: true }, { timeoutMs: TIMEOUT });
    const n = d?.name;
    const name = n && n.nameText && n.nameText.text;
    if (!n || !n.id || !name) return null;
    const knownFor = edges(n.knownFor).map((e) => titleItem(e.title)).filter(Boolean).slice(0, 8).map(({ ref, ids, ...t }) => t);
    return clean4({
      id: n.id,
      name,
      image: imageUrl(n.primaryImage && n.primaryImage.url, 600),
      professions: (n.professions || []).map((p) => p && p.profession && p.profession.text).filter(Boolean),
      bio: (n.bio && n.bio.text && n.bio.text.plainText || "").slice(0, 1500),
      birthDate: n.birthDate && n.birthDate.date,
      birthPlace: n.birthLocation && n.birthLocation.text,
      deathDate: n.deathDate && n.deathDate.date,
      knownFor
    });
  });
}
var COUNTRIES = ["US", "CA", "GB", "ES", "MX"];
var DAY30 = 30 * 24 * 3600 * 1e3;
async function proto_imdb_watch({ id, country }) {
  assertId(id, /^tt\d+$/);
  if (country != null && !COUNTRIES.includes(country)) throw kino.error("not_found", `bad country ${country}`, { userMessage: "Ese pa\xEDs no est\xE1 disponible." });
  return watchOptions(id, { country, timeoutMs: TIMEOUT });
}
async function proto_imdb_fullCast({ id, after }) {
  assertId(id, /^tt\d+$/);
  return await fullCastPage(id, after, { timeoutMs: TIMEOUT }) || { people: [] };
}
async function proto_imdb_fromTmdb({ tmdb, kind }) {
  if (kind !== "movie" && kind !== "series") throw kino.error("not_found", `bad kind ${kind}`, { userMessage: "Tipo no v\xE1lido." });
  if (typeof kino.meta !== "function") return null;
  const tt = await cached(`imdb.door.tmdb.${kind}.${tmdb}`, DAY30, async () => {
    const m = await kino.meta({ type: kind, ids: { tmdb } });
    return m?.ids?.imdb || void 0;
  });
  return tt ? { id: tt } : null;
}

// src/meta.js
var FIELDS = `id titleText { text } releaseYear { year }
  primaryImage { url width } plot { language { id } plotText { plainText } }
  titleGenres { genres(limit: 5) { genre { text } } }
  runtime { seconds }
  ratingsSummary { aggregateRating }
  metacritic { metascore { score } }
  posters: images(first: $posters, filter: { types: ["poster"] }) { edges { node { url width languages { id } } } }
  stills: images(first: $stills, filter: { types: ["still_frame"] }) { edges { node { url width height } } }`;
var ONE = `query KinoMeta($id: ID!, $posters: Int!, $stills: Int!) { title(id: $id) { ${FIELDS}
  principalCreditsV2(filter: { mode: "TOP_CAST" }) { credits(limit: 20) { name { nameText { text } primaryImage { url } } creditedRoles(first: 1) { edges { node { characters(first: 1) { edges { node { name } } } } } } } }
} }`;
var MANY = `query KinoMetaMany($ids: [ID!]!, $posters: Int!, $stills: Int!) { titles(ids: $ids) { ${FIELDS} } }`;
var HALF_DAY2 = 12 * 3600 * 1e3;
var MAX_TITLES = 25;
var MIN_POSTER = 500;
var imdbId = (query) => /^tt\d+$/.test(query?.ids?.imdb || "") ? query.ids.imdb : null;
function localeOf(lang) {
  const english = dataLang(lang) === "en";
  const chosen = kino.config.get("country");
  const country = chosen && chosen !== "US" ? chosen : english ? "US" : "MX";
  return { country, language: english ? "en-US" : country === "ES" ? "es-ES" : "es-MX" };
}
function posterOf(t, lang) {
  const others = edges(t.posters).filter((p) => (p.languages || []).some((l) => l.id === lang));
  return [t.primaryImage, ...others].find((p) => p && p.width >= MIN_POSTER)?.url;
}
function backdropOf(t) {
  const ratio = (s) => s.width / s.height;
  const wide = edges(t.stills).filter((s) => s.width >= 1280 && ratio(s) >= 1.5 && ratio(s) <= 2.4);
  return (wide.find((s) => Math.abs(ratio(s) - 16 / 9) <= 0.1) || wide[0])?.url;
}
var castOf = (t) => (t.principalCreditsV2?.[0]?.credits || []).slice(0, 20).map((c) => {
  const name = c.name && c.name.nameText && c.name.nameText.text;
  if (!name) return null;
  const character = edges(c.creditedRoles).map((r) => edges(r.characters)[0]).find(Boolean)?.name;
  const photo = imageUrl(c.name.primaryImage && c.name.primaryImage.url, 200);
  return { name, ...character && { character }, ...photo && { photo } };
}).filter(Boolean);
function build(t, { language }, widths) {
  if (!t?.titleText?.text) return null;
  const lang = language.slice(0, 2);
  const ratings = [];
  const imdb = t.ratingsSummary && t.ratingsSummary.aggregateRating;
  if (imdb != null) ratings.push({ source: "imdb", value: imdb });
  const mc = t.metacritic && t.metacritic.metascore && t.metacritic.metascore.score;
  if (mc != null) ratings.push({ source: "metacritic", value: mc });
  const secs = t.runtime && t.runtime.seconds;
  const out = {
    title: t.titleText.text,
    // With none in that language IMDb gives the English one: Kino's next source may have it.
    overview: t.plot?.language?.id?.slice(0, 2) === lang ? t.plot.plotText?.plainText : void 0,
    poster: imageUrl(posterOf(t, lang), widths.poster),
    backdrop: imageUrl(backdropOf(t), widths.backdrop),
    year: t.releaseYear && t.releaseYear.year != null ? String(t.releaseYear.year) : void 0,
    genres: (t.titleGenres && t.titleGenres.genres || []).map((g) => g.genre && g.genre.text).filter(Boolean),
    runtimeMinutes: secs ? Math.round(secs / 60) : void 0,
    ratings
  };
  for (const k of Object.keys(out)) if (out[k] == null || out[k] === "") delete out[k];
  return out;
}
async function meta(query) {
  const id = imdbId(query);
  if (!id) return null;
  const locale = localeOf(query.lang);
  return cached(`imdb.meta3.${locale.language}.${id}`, HALF_DAY2, async () => {
    const { title } = await gql(ONE, { id, posters: 50, stills: 25 }, { timeoutMs: 5e3, ...locale });
    const out = build(title, locale, { poster: 600, backdrop: 1280 });
    return out && { ...out, cast: castOf(title) };
  }, locale.country);
}
async function metaMany({ titles, lang } = {}) {
  const locale = localeOf(lang);
  const ids = (titles || []).map((t, i) => i < MAX_TITLES ? imdbId(t) : null);
  const key = (id) => `imdb.many2.${locale.language}.${locale.country}.${id}`;
  const known = /* @__PURE__ */ new Map();
  for (const id of ids) if (id && !known.has(id)) known.set(id, stored(key(id)));
  const missing = [...known.keys()].filter((id) => known.get(id) === void 0);
  if (missing.length) {
    const found = await gql(MANY, { ids: missing, posters: 10, stills: 6 }, { timeoutMs: 8e3, ...locale });
    const byId = new Map((found.titles || []).map((t) => [t?.id, t]));
    for (const id of missing) {
      known.set(id, build(byId.get(id), locale, { poster: "{width}", backdrop: "{width}" }));
      if (byId.has(id)) store(key(id), known.get(id), HALF_DAY2);
    }
  }
  return ids.map((id) => id ? known.get(id) : null);
}

// src/trailer.js
async function trailer(title) {
  const id = typeof title === "string" ? (/^title:(tt\d+)(?::|$)/.exec(title) || [])[1] : title?.ids?.imdb;
  if (!/^tt\d+$/.test(id || "")) return null;
  const t = await proto_imdb_trailer({ id });
  const sources = t?.sources || t?.url && [{ url: t.url, mime: t.mime }];
  if (!sources) return null;
  return { sources, subtitles: t.subtitles, thumbnail: t.thumbnail, expiresInSeconds: t.expiresInSeconds, title: t.name, from: "IMDb" };
}
export {
  meta,
  metaMany,
  proto_imdb_cast,
  proto_imdb_fromTmdb,
  proto_imdb_fullCast,
  proto_imdb_images,
  proto_imdb_person,
  proto_imdb_search,
  proto_imdb_title,
  proto_imdb_trailer,
  proto_imdb_watch,
  trailer
};
