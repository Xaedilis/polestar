'use strict';
// The game's AddOns list shows each addon's `## Title` and `## Notes`, and in
// a client language the `## Title-<locale>` and `## Notes-<locale>` beside
// them. These are the translations of every PolestarPlus addon's, written once
// here (AI translations, glossary: data/i18n/glossary; PolestarPlus, Codex
// and the names of people and projects are kept as they are).
//
//   tocLines(addon) -> ['## Title-deDE: ...', '## Notes-deDE: ...', ...]
//     for every locale (LOCALE_CODES order). addon: the folder name;
//     the language folders PolestarPlus_<locale> name their own language.
//   languageAddon(locale) -> 'PolestarPlus_<locale>': our guides' texts
//     (Texts.lua) and the game's names (Names.lua) in that language, one
//     load-on-demand folder (rust/crates/forge-guide/src/toc.rs is the twin)
//   languageToc(locale, iface, version) -> its TOC, written alike by
//     `forge guide compile` and `forge data names`
//   retiredLanguageAddons(locale) -> the two folders it replaced (0.3.0)
// The TOCs in the repository carry these lines as they are; the generated
// ones (Codex, QuestDB, ItemDB, Guides, the language folders) get them from their
// builders. tests/i18n-toc.test.js checks every TOC under addon/.

const { LOCALES, LOCALE_CODES } = require('./locales');
const { GENERATED_MARKER } = require('../pack/format');

const TEXT = {
	PolestarPlus: {
		title: { deDE: 'PolestarPlus', esES: 'PolestarPlus', esMX: 'PolestarPlus', frFR: 'PolestarPlus', koKR: 'PolestarPlus', ptBR: 'PolestarPlus', ruRU: 'PolestarPlus', zhCN: 'PolestarPlus', zhTW: 'PolestarPlus' },
		notes: {
			deDE: 'Leveling-Guides für World of Warcraft: Forever.',
			esES: 'Guías para subir de nivel en World of Warcraft: Forever.',
			esMX: 'Guías para subir de nivel en World of Warcraft: Forever.',
			frFR: 'Guides de montée en niveau pour World of Warcraft: Forever.',
			koKR: 'World of Warcraft: Forever 레벨업 가이드.',
			ptBR: 'Guias de evolução para World of Warcraft: Forever.',
			ruRU: 'Гайды по прокачке для World of Warcraft: Forever.',
			zhCN: '魔兽世界：Forever 练级指南。',
			zhTW: 'World of Warcraft: Forever 的升級指南。',
		},
	},
	PolestarPlus_Codex: {
		title: { deDE: 'PolestarPlus Codex', esES: 'PolestarPlus Codex', esMX: 'PolestarPlus Codex', frFR: 'PolestarPlus Codex', koKR: 'PolestarPlus Codex', ptBR: 'PolestarPlus Codex', ruRU: 'PolestarPlus Codex', zhCN: 'PolestarPlus Codex', zhTW: 'PolestarPlus Codex' },
		notes: {
			deDE: 'Teil von PolestarPlus: Gegenstände, Reittiere, Haustiere, NPCs, Quests und wo man sie bekommt, Dungeons und Rares, für Nachschlagen, Dungeons und Rares. Wird bei Bedarf geladen.',
			esES: 'Parte de PolestarPlus: objetos, monturas, mascotas, PNJ, misiones y dónde conseguirlos, mazmorras y raros, para Buscador, Mazmorras y Raros. Se carga bajo demanda.',
			esMX: 'Parte de PolestarPlus: objetos, monturas, mascotas, PNJ, misiones y dónde conseguirlos, calabozos y raros, para Buscador, Calabozos y Raros. Se carga bajo demanda.',
			frFR: 'Fait partie de PolestarPlus : objets, montures, mascottes, PNJ, quêtes et où les obtenir, donjons et rares, pour Recherche, Donjons et Rares. Chargé à la demande.',
			koKR: 'PolestarPlus의 일부: 아이템, 탈것, 애완동물, NPC, 퀘스트와 얻는 곳, 던전과 희귀 몬스터. 찾아보기, 던전, 희귀에서 씁니다. 필요할 때 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: itens, montarias, mascotes, PNJs, missões e onde obtê-los, masmorras e raros, para Consulta, Masmorras e Raros. Carregado sob demanda.',
			ruRU: 'Часть PolestarPlus: предметы, транспорт, питомцы, NPC, задания и где их получить, подземелья и редкие существа для разделов «Поиск», «Подземелья» и «Редкие». Загружается по требованию.',
			zhCN: 'PolestarPlus 的组成部分：物品、坐骑、宠物、NPC、任务及其获取途径、地下城和稀有怪物，供查询、地下城和稀有页面使用。按需加载。',
			zhTW: 'PolestarPlus 的一部分：物品、坐騎、寵物、NPC、任務及其取得方式、地城與稀有怪物，供查詢、地城與稀有頁面使用。按需載入。',
		},
	},
	PolestarPlus_Guides: {
		title: { deDE: 'PolestarPlus Guides', esES: 'PolestarPlus: guías', esMX: 'PolestarPlus: guías', frFR: 'PolestarPlus : guides', koKR: 'PolestarPlus 가이드', ptBR: 'PolestarPlus: guias', ruRU: 'PolestarPlus: гайды', zhCN: 'PolestarPlus 指南', zhTW: 'PolestarPlus 指南' },
		notes: {
			deDE: 'Leveling-, Berufs-, Ruf- und Sammel-Guides für PolestarPlus.',
			esES: 'Guías de subida de nivel, profesiones, reputación y coleccionables para PolestarPlus.',
			esMX: 'Guías de subida de nivel, profesiones, reputación y coleccionables para PolestarPlus.',
			frFR: 'Guides de montée en niveau, de métiers, de réputation et de collection pour PolestarPlus.',
			koKR: 'PolestarPlus용 레벨업, 전문 기술, 평판, 수집품 가이드.',
			ptBR: 'Guias de evolução, profissões, reputação e colecionáveis para o PolestarPlus.',
			ruRU: 'Гайды по прокачке, профессиям, репутации и коллекциям для PolestarPlus.',
			zhCN: 'PolestarPlus 的练级、专业、声望和收藏指南。',
			zhTW: 'PolestarPlus 的升級、專業、聲望與收藏指南。',
		},
	},
	PolestarPlus_Guides_Alliance: {
		title: { deDE: 'PolestarPlus Guides (Allianz)', esES: 'PolestarPlus: guías (Alianza)', esMX: 'PolestarPlus: guías (Alianza)', frFR: 'PolestarPlus : guides (Alliance)', koKR: 'PolestarPlus 가이드 (얼라이언스)', ptBR: 'PolestarPlus: guias (Aliança)', ruRU: 'PolestarPlus: гайды (Альянс)', zhCN: 'PolestarPlus 指南（联盟）', zhTW: 'PolestarPlus 指南（聯盟）' },
		notes: {
			deDE: 'Guides von PolestarPlus für Charaktere der Allianz, mit den Laufwegen jedes Volkes. Wird bei Bedarf geladen.',
			esES: 'Guías de PolestarPlus para personajes de la Alianza, con los recorridos de cada raza. Se carga bajo demanda.',
			esMX: 'Guías de PolestarPlus para personajes de la Alianza, con los recorridos de cada raza. Se carga bajo demanda.',
			frFR: 'Guides de PolestarPlus pour les personnages de l\'Alliance, avec les trajets de chaque race. Chargé à la demande.',
			koKR: '얼라이언스 캐릭터를 위한 PolestarPlus 가이드와 종족별 도보 경로. 필요할 때 불러옵니다.',
			ptBR: 'Guias do PolestarPlus para personagens da Aliança, com os trajetos de cada raça. Carregado sob demanda.',
			ruRU: 'Гайды PolestarPlus для персонажей Альянса с пешими маршрутами каждой расы. Загружается по требованию.',
			zhCN: 'PolestarPlus 的联盟角色指南，含各种族的步行路线。按需加载。',
			zhTW: 'PolestarPlus 的聯盟角色指南，含各種族的步行路線。按需載入。',
		},
	},
	PolestarPlus_Guides_Horde: {
		title: { deDE: 'PolestarPlus Guides (Horde)', esES: 'PolestarPlus: guías (Horda)', esMX: 'PolestarPlus: guías (Horda)', frFR: 'PolestarPlus : guides (Horde)', koKR: 'PolestarPlus 가이드 (호드)', ptBR: 'PolestarPlus: guias (Horda)', ruRU: 'PolestarPlus: гайды (Орда)', zhCN: 'PolestarPlus 指南（部落）', zhTW: 'PolestarPlus 指南（部落）' },
		notes: {
			deDE: 'Guides von PolestarPlus für Charaktere der Horde, mit den Laufwegen jedes Volkes. Wird bei Bedarf geladen.',
			esES: 'Guías de PolestarPlus para personajes de la Horda, con los recorridos de cada raza. Se carga bajo demanda.',
			esMX: 'Guías de PolestarPlus para personajes de la Horda, con los recorridos de cada raza. Se carga bajo demanda.',
			frFR: 'Guides de PolestarPlus pour les personnages de la Horde, avec les trajets de chaque race. Chargé à la demande.',
			koKR: '호드 캐릭터를 위한 PolestarPlus 가이드와 종족별 도보 경로. 필요할 때 불러옵니다.',
			ptBR: 'Guias do PolestarPlus para personagens da Horda, com os trajetos de cada raça. Carregado sob demanda.',
			ruRU: 'Гайды PolestarPlus для персонажей Орды с пешими маршрутами каждой расы. Загружается по требованию.',
			zhCN: 'PolestarPlus 的部落角色指南，含各种族的步行路线。按需加载。',
			zhTW: 'PolestarPlus 的部落角色指南，含各種族的步行路線。按需載入。',
		},
	},
	PolestarPlus_ItemDB: {
		title: { deDE: 'PolestarPlus Gegenstandsdaten', esES: 'PolestarPlus: datos de objetos', esMX: 'PolestarPlus: datos de objetos', frFR: 'PolestarPlus : données d\'objets', koKR: 'PolestarPlus 아이템 데이터', ptBR: 'PolestarPlus: dados de itens', ruRU: 'PolestarPlus: данные предметов', zhCN: 'PolestarPlus 物品数据', zhTW: 'PolestarPlus 物品資料' },
		notes: {
			deDE: 'Gegenstandswerte für PolestarPlus Ausrüstungsratschläge. Wird bei Bedarf geladen.',
			esES: 'Estadísticas de objetos para los consejos de equipo de PolestarPlus. Se carga bajo demanda.',
			esMX: 'Estadísticas de objetos para los consejos de equipo de PolestarPlus. Se carga bajo demanda.',
			frFR: 'Caractéristiques des objets pour les conseils d\'équipement de PolestarPlus. Chargé à la demande.',
			koKR: 'PolestarPlus 장비 조언에 쓰는 아이템 능력치. 필요할 때 불러옵니다.',
			ptBR: 'Atributos de itens para as dicas de equipamento do PolestarPlus. Carregado sob demanda.',
			ruRU: 'Характеристики предметов для советов PolestarPlus по снаряжению. Загружается по требованию.',
			zhCN: 'PolestarPlus 装备建议所用的物品属性。按需加载。',
			zhTW: 'PolestarPlus 裝備建議所用的物品屬性。按需載入。',
		},
	},
	PolestarPlus_Nav: {
		title: { deDE: 'PolestarPlus Navigation', esES: 'PolestarPlus: navegación', esMX: 'PolestarPlus: navegación', frFR: 'PolestarPlus : navigation', koKR: 'PolestarPlus 길찾기', ptBR: 'PolestarPlus: navegação', ruRU: 'PolestarPlus: навигация', zhCN: 'PolestarPlus 导航', zhTW: 'PolestarPlus 導航' },
		notes: {
			deDE: 'Teil von PolestarPlus: Laufwege für den Pfeil, mit PolestarPlus eigener Wegfindung, entstanden aus der Wegfindung von Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, mit seiner Erlaubnis verwendet). Wird bei Bedarf geladen.',
			esES: 'Parte de PolestarPlus: rutas a pie para la flecha, con el cálculo de rutas propio de PolestarPlus, que partió del de Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, usado con su permiso). Se carga bajo demanda.',
			esMX: 'Parte de PolestarPlus: rutas a pie para la flecha, con el cálculo de rutas propio de PolestarPlus, que partió del de Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, usado con su permiso). Se carga bajo demanda.',
			frFR: 'Fait partie de PolestarPlus : itinéraires à pied pour la flèche, calculés par le routeur de PolestarPlus, issu de celui de Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, utilisé avec sa permission). Chargé à la demande.',
			koKR: 'PolestarPlus의 일부: 화살표용 도보 경로. Shortest Path Forever의 길찾기(Cillian Berragan, github.com/cjber/shortest-path-forever, 허락을 받아 사용)에서 출발한 PolestarPlus 자체 길찾기를 씁니다. 필요할 때 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: rotas a pé para a seta, com o cálculo de rotas próprio do PolestarPlus, que partiu do Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, usado com permissão dele). Carregado sob demanda.',
			ruRU: 'Часть PolestarPlus: пешие маршруты для стрелки, построенные собственным алгоритмом PolestarPlus, выросшим из алгоритма Shortest Path Forever (Cillian Berragan, github.com/cjber/shortest-path-forever, используется с его разрешения). Загружается по требованию.',
			zhCN: 'PolestarPlus 的组成部分：为箭头提供步行路线，采用 PolestarPlus 自己的寻路，源自 Shortest Path Forever 的寻路（Cillian Berragan，github.com/cjber/shortest-path-forever，经其许可使用）。按需加载。',
			zhTW: 'PolestarPlus 的一部分：為箭頭提供步行路線，採用 PolestarPlus 自己的尋路，源自 Shortest Path Forever 的尋路（Cillian Berragan，github.com/cjber/shortest-path-forever，經其許可使用）。按需載入。',
		},
	},
	PolestarPlus_Options: {
		title: { deDE: 'PolestarPlus-Einstellungen', esES: 'PolestarPlus: configuración', esMX: 'PolestarPlus: configuración', frFR: 'PolestarPlus : réglages', koKR: 'PolestarPlus 설정', ptBR: 'PolestarPlus: configurações', ruRU: 'PolestarPlus: настройки', zhCN: 'PolestarPlus 设置', zhTW: 'PolestarPlus 設定' },
		notes: {
			deDE: 'Teil von PolestarPlus: das Einstellungsfenster, seine Darstellungsseiten und ihre Vorschauen. Wird geladen, wenn du die Einstellungen öffnest.',
			esES: 'Parte de PolestarPlus: la ventana de configuración, sus páginas de aspecto y sus vistas previas. Se carga al abrir la configuración.',
			esMX: 'Parte de PolestarPlus: la ventana de configuración, sus páginas de aspecto y sus vistas previas. Se carga al abrir la configuración.',
			frFR: 'Fait partie de PolestarPlus : la fenêtre des réglages, ses pages d\'apparence et leurs aperçus. Chargé à l\'ouverture des réglages.',
			koKR: 'PolestarPlus의 일부: 설정 창과 모양 페이지, 그 미리 보기. 설정을 열 때 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: a janela de configurações, suas páginas de aparência e as prévias delas. Carregado ao abrir as configurações.',
			ruRU: 'Часть PolestarPlus: окно настроек, его страницы оформления и их предпросмотр. Загружается при открытии настроек.',
			zhCN: 'PolestarPlus 的组成部分：设置窗口、外观页面及其预览。打开设置时加载。',
			zhTW: 'PolestarPlus 的一部分：設定視窗、外觀頁面及其預覽。開啟設定時載入。',
		},
	},
	// The quest-log modes (#3701): Free mode and the finished-quest guide's planner, loaded when one opens.
	PolestarPlus_FreeMode: {
		title: { deDE: 'PolestarPlus-Freimodus', esES: 'PolestarPlus: modo libre', esMX: 'PolestarPlus: modo libre', frFR: 'PolestarPlus : mode libre', koKR: 'PolestarPlus 자유 모드', ptBR: 'PolestarPlus: modo livre', ruRU: 'PolestarPlus: свободный режим', zhCN: 'PolestarPlus 自由模式', zhTW: 'PolestarPlus 自由模式' },
		notes: {
			deDE: 'Teil von PolestarPlus: der Freimodus, deine eigenen Quests als Guide, und der Guide zum Abgeben erledigter Quests. Wird geladen, wenn einer davon geöffnet wird.',
			esES: 'Parte de PolestarPlus: el modo libre, tus propias misiones como guía, y la guía para entregar tus misiones completadas. Se carga al abrir uno de ellos.',
			esMX: 'Parte de PolestarPlus: el modo libre, tus propias misiones como guía, y la guía para entregar tus misiones terminadas. Se carga al abrir uno de ellos.',
			frFR: 'Fait partie de PolestarPlus : le mode libre, vos propres quêtes comme guide, et le guide pour rendre vos quêtes terminées. Chargé à l\'ouverture de l\'un d\'eux.',
			koKR: 'PolestarPlus의 일부: 자유 모드(내가 받은 퀘스트를 가이드로)와 완료한 퀘스트 제출 가이드. 둘 중 하나를 열 때 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: o modo livre, suas próprias missões como guia, e o guia para entregar suas missões concluídas. Carregado ao abrir um deles.',
			ruRU: 'Часть PolestarPlus: свободный режим, ваши собственные задания как гайд, и гайд для сдачи выполненных заданий. Загружается при открытии одного из них.',
			zhCN: 'PolestarPlus 的组成部分：自由模式（把你自己的任务当作指南）和交还已完成任务的指南。打开其中之一时加载。',
			zhTW: 'PolestarPlus 的一部分：自由模式（把你自己的任務當作指南）和繳交已完成任務的指南。開啟其中之一時載入。',
		},
	},

	// PolestarPlus's ten skins and the Atlas layout (one folder since 0.4.3, #3507): loaded with the first one used or listed.
	PolestarPlus_Skins: {
		title: { deDE: 'PolestarPlus-Skins', esES: 'PolestarPlus: aspectos', esMX: 'PolestarPlus: aspectos', frFR: 'PolestarPlus : skins', koKR: 'PolestarPlus 스킨', ptBR: 'PolestarPlus: aparências', ruRU: 'PolestarPlus: облики', zhCN: 'PolestarPlus 皮肤', zhTW: 'PolestarPlus 外觀主題' },
		notes: {
			deDE: 'Teil von PolestarPlus: seine zehn Skins und das Atlas-Layout. Wird geladen, wenn du einen davon verwendest oder die Einstellungen sie auflisten.',
			esES: 'Parte de PolestarPlus: sus diez aspectos y el diseño Atlas. Se carga al usar uno de ellos o cuando la configuración los muestra.',
			esMX: 'Parte de PolestarPlus: sus diez aspectos y el diseño Atlas. Se carga al usar uno de ellos o cuando la configuración los muestra.',
			frFR: 'Fait partie de PolestarPlus : ses dix skins et la disposition Atlas. Chargé quand vous en utilisez un ou quand les réglages les affichent.',
			koKR: 'PolestarPlus의 일부: 스킨 열 가지와 Atlas 레이아웃. 그중 하나를 쓰거나 설정에서 목록을 보일 때 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: suas dez aparências e o layout Atlas. Carregado ao usar uma delas ou quando as configurações as mostram.',
			ruRU: 'Часть PolestarPlus: его десять обликов и макет Atlas. Загружается, когда выбран один из них или когда настройки показывают их список.',
			zhCN: 'PolestarPlus 的组成部分：十款皮肤和 Atlas 布局。使用其中之一或在设置中列出它们时加载。',
			zhTW: 'PolestarPlus 的一部分：十款外觀主題與 Atlas 版面。使用其中之一或在設定中列出它們時載入。',
		},
	},
	PolestarPlus_QuestDB: {
		title: { deDE: 'PolestarPlus Quest-Datenbank', esES: 'PolestarPlus: base de datos de misiones', esMX: 'PolestarPlus: base de datos de misiones', frFR: 'PolestarPlus : base de données des quêtes', koKR: 'PolestarPlus 퀘스트 데이터베이스', ptBR: 'PolestarPlus: banco de dados de missões', ruRU: 'PolestarPlus: база заданий', zhCN: 'PolestarPlus 任务数据库', zhTW: 'PolestarPlus 任務資料庫' },
		notes: {
			deDE: 'Quest-, NPC-, Objekt- und Gegenstandsdaten für PolestarPlus Questmarkierungen und Tooltips. Wird bei Bedarf geladen.',
			esES: 'Datos de misiones, PNJ y objetos para los marcadores de misión y las descripciones emergentes de PolestarPlus. Se carga bajo demanda.',
			esMX: 'Datos de misiones, PNJ y objetos para los marcadores de misión y las descripciones emergentes de PolestarPlus. Se carga bajo demanda.',
			frFR: 'Données des quêtes, PNJ et objets pour les marqueurs de quête et les infobulles de PolestarPlus. Chargé à la demande.',
			koKR: 'PolestarPlus 퀘스트 표시와 툴팁에 쓰는 퀘스트, NPC, 물체, 아이템 데이터. 필요할 때 불러옵니다.',
			ptBR: 'Dados de missões, PNJs, objetos e itens para os marcadores de missão e as dicas do PolestarPlus. Carregado sob demanda.',
			ruRU: 'Данные заданий, NPC, объектов и предметов для меток заданий и подсказок PolestarPlus. Загружается по требованию.',
			zhCN: 'PolestarPlus 任务标记和鼠标提示所用的任务、NPC、物体和物品数据。按需加载。',
			zhTW: 'PolestarPlus 任務標記與滑鼠提示所用的任務、NPC、物件與物品資料。按需載入。',
		},
	},
	PolestarPlus_Recorder: {
		title: { deDE: 'PolestarPlus Recorder', esES: 'PolestarPlus Recorder', esMX: 'PolestarPlus Recorder', frFR: 'PolestarPlus : enregistreur', koKR: 'PolestarPlus 기록기', ptBR: 'PolestarPlus: gravador', ruRU: 'PolestarPlus: запись', zhCN: 'PolestarPlus 记录器', zhTW: 'PolestarPlus 記錄器' },
		notes: {
			deDE: 'Zeichnet beim Spielen Quests, Wege und Weltdaten auf, um PolestarPlus-Guides zu schreiben. /psrec',
			esES: 'Graba misiones, rutas y datos del mundo mientras juegas, para crear guías de PolestarPlus. /psrec',
			esMX: 'Graba misiones, rutas y datos del mundo mientras juegas, para crear guías de PolestarPlus. /psrec',
			frFR: 'Enregistre les quêtes, les trajets et les données du monde pendant que vous jouez, pour écrire des guides PolestarPlus. /psrec',
			koKR: '플레이하는 동안 퀘스트, 경로, 월드 데이터를 기록해 PolestarPlus 가이드 작성에 씁니다. /psrec',
			ptBR: 'Grava missões, rotas e dados do mundo enquanto você joga, para criar guias do PolestarPlus. /psrec',
			ruRU: 'Записывает задания, маршруты и данные мира во время игры, для создания гайдов PolestarPlus. /psrec',
			zhCN: '在游戏时记录任务、路线和世界数据，用于编写 PolestarPlus 指南。/psrec',
			zhTW: '在遊戲時記錄任務、路線與世界資料，用於撰寫 PolestarPlus 指南。/psrec',
		},
	},
	// The games to play on a flight (Maps/Arcade.lua): loaded the first time Play is pressed.
	PolestarPlus_Arcade: {
		title: { deDE: 'PolestarPlus Arcade', esES: 'PolestarPlus: arcade', esMX: 'PolestarPlus: arcade', frFR: 'PolestarPlus : arcade', koKR: 'PolestarPlus 아케이드', ptBR: 'PolestarPlus: arcade', ruRU: 'PolestarPlus: аркада', zhCN: 'PolestarPlus 街机', zhTW: 'PolestarPlus 街機' },
		notes: {
			deDE: 'Teil von PolestarPlus: Spiele zum Spielen während eines Flugs. Wird geladen, wenn du auf Spielen klickst.',
			esES: 'Parte de PolestarPlus: juegos para jugar durante un vuelo. Se carga cuando pulsas Jugar.',
			esMX: 'Parte de PolestarPlus: juegos para jugar durante un vuelo. Se carga cuando pulsas Jugar.',
			frFR: 'Fait partie de PolestarPlus : des jeux à jouer pendant un vol. Chargé quand vous cliquez sur Jouer.',
			koKR: 'PolestarPlus의 일부: 비행 중에 즐기는 게임. 플레이를 누르면 불러옵니다.',
			ptBR: 'Parte do PolestarPlus: jogos para jogar durante um voo. Carregado quando você clica em Jogar.',
			ruRU: 'Часть PolestarPlus: игры, чтобы поиграть в полёте. Загружается, когда вы нажимаете «Играть».',
			zhCN: 'PolestarPlus 的组成部分：飞行途中可玩的游戏。点击“开始游戏”时加载。',
			zhTW: 'PolestarPlus 的一部分：飛行途中可玩的遊戲。點擊「開始遊戲」時載入。',
		},
	},
	// The Skin API's example (docs/SKINS-API.md): in the repository only, never in a release.
	PolestarPlus_Skin_Example: {
		title: { deDE: 'PolestarPlus: Design-Beispiel', esES: 'PolestarPlus: tema de ejemplo', esMX: 'PolestarPlus: tema de ejemplo', frFR: "PolestarPlus : habillage d'exemple", koKR: 'PolestarPlus 스킨 예제', ptBR: 'PolestarPlus: tema de exemplo', ruRU: 'PolestarPlus: пример оформления', zhCN: 'PolestarPlus 皮肤示例', zhTW: 'PolestarPlus 皮膚範例' },
		notes: {
			deDE: 'Ein Beispiel-Design für PolestarPlus (Moonlit) für Design-Autoren. Nicht Teil von PolestarPlus Veröffentlichung.',
			esES: 'Un tema de ejemplo para PolestarPlus (Moonlit), para autores de temas. No forma parte de la versión de PolestarPlus.',
			esMX: 'Un tema de ejemplo para PolestarPlus (Moonlit), para autores de temas. No forma parte de la versión de PolestarPlus.',
			frFR: "Un habillage d'exemple pour PolestarPlus (Moonlit), pour les auteurs d'habillages. Ne fait pas partie de la version publiée de PolestarPlus.",
			koKR: '스킨 제작자를 위한 PolestarPlus 예제 스킨(Moonlit). PolestarPlus 배포판에는 포함되지 않습니다.',
			ptBR: 'Um tema de exemplo para o PolestarPlus (Moonlit), para autores de temas. Não faz parte da versão do PolestarPlus.',
			ruRU: 'Пример оформления для PolestarPlus (Moonlit) для авторов оформлений. Не входит в выпуск PolestarPlus.',
			zhCN: '供皮肤作者参考的 PolestarPlus 示例皮肤（Moonlit）。不属于 PolestarPlus 的发行版。',
			zhTW: '供皮膚作者參考的 PolestarPlus 範例皮膚（Moonlit）。不屬於 PolestarPlus 的發行版本。',
		},
	},
};

// The per-language folders: { title, notes } templates, %1 the locale code,
// %2 the folder's language in this language.
const LANGUAGE_PREFIX = 'PolestarPlus_';
const PER_LANGUAGE = {
	[LANGUAGE_PREFIX]: {
		deDE: ['PolestarPlus - %2', 'Guide-Texte und Spielnamen für PolestarPlus (Quests, NPCs, Objekte, Gegenstände, Instanzen und mehr). Sprache: %2. Wird bei Bedarf geladen, nur in einem Client dieser Sprache.'],
		esES: ['PolestarPlus - %2', 'Textos de las guías y nombres del juego para PolestarPlus (misiones, PNJ, objetos, instancias y más). Idioma: %2. Se carga bajo demanda solo en un cliente en ese idioma.'],
		esMX: ['PolestarPlus - %2', 'Textos de las guías y nombres del juego para PolestarPlus (misiones, PNJ, objetos, instancias y más). Idioma: %2. Se carga bajo demanda solo en un cliente en ese idioma.'],
		frFR: ['PolestarPlus - %2', 'Textes des guides et noms du jeu pour PolestarPlus (quêtes, PNJ, objets, instances et plus). Langue : %2. Chargé à la demande, uniquement sur un client dans cette langue.'],
		koKR: ['PolestarPlus - %2', 'PolestarPlus 가이드 텍스트와 게임 이름(퀘스트, NPC, 물체, 아이템, 인스턴스 등). 언어: %2. 해당 언어 클라이언트에서만 필요할 때 불러옵니다.'],
		ptBR: ['PolestarPlus - %2', 'Textos dos guias e nomes do jogo para o PolestarPlus (missões, PNJs, objetos, itens, instâncias e mais). Idioma: %2. Carregado sob demanda, só em um cliente nesse idioma.'],
		ruRU: ['PolestarPlus - %2', 'Тексты гайдов и названия из игры для PolestarPlus (задания, NPC, объекты, предметы, подземелья и другое). Язык: %2. Загружается по требованию, только в клиенте на этом языке.'],
		zhCN: ['PolestarPlus - %2', 'PolestarPlus 的指南文本和游戏名称（任务、NPC、物体、物品、副本等）。语言：%2。仅在该语言的客户端中按需加载。'],
		zhTW: ['PolestarPlus - %2', 'PolestarPlus 的指南文字與遊戲名稱（任務、NPC、物件、物品、副本等）。語言：%2。僅在該語言的用戶端中按需載入。'],
	},
};

// Each language's name in each language, as it reads after "Language:".
const LANGUAGE_NAMES = {
	deDE: { deDE: 'Deutsch', esES: 'Spanisch (Spanien)', esMX: 'Spanisch (Lateinamerika)', frFR: 'Französisch', koKR: 'Koreanisch', ptBR: 'Portugiesisch (Brasilien)', ruRU: 'Russisch', zhCN: 'Chinesisch (vereinfacht)', zhTW: 'Chinesisch (traditionell)' },
	esES: { deDE: 'alemán', esES: 'español (España)', esMX: 'español (Latinoamérica)', frFR: 'francés', koKR: 'coreano', ptBR: 'portugués (Brasil)', ruRU: 'ruso', zhCN: 'chino (simplificado)', zhTW: 'chino (tradicional)' },
	esMX: { deDE: 'alemán', esES: 'español (España)', esMX: 'español (Latinoamérica)', frFR: 'francés', koKR: 'coreano', ptBR: 'portugués (Brasil)', ruRU: 'ruso', zhCN: 'chino (simplificado)', zhTW: 'chino (tradicional)' },
	frFR: { deDE: 'allemand', esES: 'espagnol (Espagne)', esMX: 'espagnol (Amérique latine)', frFR: 'français', koKR: 'coréen', ptBR: 'portugais (Brésil)', ruRU: 'russe', zhCN: 'chinois (simplifié)', zhTW: 'chinois (traditionnel)' },
	koKR: { deDE: '독일어', esES: '스페인어(스페인)', esMX: '스페인어(중남미)', frFR: '프랑스어', koKR: '한국어', ptBR: '포르투갈어(브라질)', ruRU: '러시아어', zhCN: '중국어(간체)', zhTW: '중국어(번체)' },
	ptBR: { deDE: 'alemão', esES: 'espanhol (Espanha)', esMX: 'espanhol (América Latina)', frFR: 'francês', koKR: 'coreano', ptBR: 'português (Brasil)', ruRU: 'russo', zhCN: 'chinês (simplificado)', zhTW: 'chinês (tradicional)' },
	ruRU: { deDE: 'немецкий', esES: 'испанский (Испания)', esMX: 'испанский (Латинская Америка)', frFR: 'французский', koKR: 'корейский', ptBR: 'португальский (Бразилия)', ruRU: 'русский', zhCN: 'китайский (упрощенный)', zhTW: 'китайский (традиционный)' },
	zhCN: { deDE: '德语', esES: '西班牙语（西班牙）', esMX: '西班牙语（拉丁美洲）', frFR: '法语', koKR: '韩语', ptBR: '葡萄牙语（巴西）', ruRU: '俄语', zhCN: '简体中文', zhTW: '繁体中文' },
	zhTW: { deDE: '德語', esES: '西班牙語（西班牙）', esMX: '西班牙語（拉丁美洲）', frFR: '法語', koKR: '韓語', ptBR: '葡萄牙語（巴西）', ruRU: '俄語', zhCN: '簡體中文', zhTW: '繁體中文' },
};

// Our pack's race parts (PolestarPlus_Guides_<race file>: a race's class chains
// and the baked legs of the guides it may follow): { title, notes } templates,
// %2 the race in this language (the addon's own Locales/ names).
const RACE_PART_PREFIX = 'PolestarPlus_Guides_';
const PER_RACE = {
	deDE: ['PolestarPlus Guides (%2)', 'Leveling-Guides von PolestarPlus und ihre Laufwege für Charaktere der Rasse %2. Wird bei Bedarf geladen.'],
	esES: ['PolestarPlus: guías (%2)', 'Guías de subida de nivel de PolestarPlus y sus rutas a pie para personajes de la raza %2. Se carga bajo demanda.'],
	esMX: ['PolestarPlus: guías (%2)', 'Guías de subida de nivel de PolestarPlus y sus rutas a pie para personajes de la raza %2. Se carga bajo demanda.'],
	frFR: ['PolestarPlus : guides (%2)', 'Guides de montée en niveau de PolestarPlus et leurs trajets à pied pour les personnages de la race %2. Chargé à la demande.'],
	koKR: ['PolestarPlus 가이드 (%2)', '%2 캐릭터를 위한 PolestarPlus 레벨업 가이드와 도보 경로. 필요할 때 불러옵니다.'],
	ptBR: ['PolestarPlus: guias (%2)', 'Guias de evolução do PolestarPlus e suas rotas a pé para personagens da raça %2. Carregado sob demanda.'],
	ruRU: ['PolestarPlus: гайды (%2)', 'Гайды PolestarPlus по прокачке и их пешие маршруты для персонажей расы «%2». Загружается по требованию.'],
	zhCN: ['PolestarPlus 指南（%2）', 'PolestarPlus 为%2角色提供的练级指南及其步行路线。按需加载。'],
	zhTW: ['PolestarPlus 指南（%2）', 'PolestarPlus 為%2角色提供的升級指南及其步行路線。按需載入。'],
};
// Each race (by race file) in each language, as addon/PolestarPlus/Locales/ has it.
const RACE_NAMES = {
	deDE: { Human: 'Mensch', Orc: 'Orc', Dwarf: 'Zwerg', NightElf: 'Nachtelf', Scourge: 'Untoter', Tauren: 'Tauren', Gnome: 'Gnom', Troll: 'Troll', Skyborne: 'Himmelsgeborene' },
	esES: { Human: 'Humano', Orc: 'Orco', Dwarf: 'Enano', NightElf: 'Elfo de la noche', Scourge: 'No-muerto', Tauren: 'Tauren', Gnome: 'Gnomo', Troll: 'Trol', Skyborne: 'Cielonato' },
	esMX: { Human: 'Humano', Orc: 'Orco', Dwarf: 'Enano', NightElf: 'Elfo de la noche', Scourge: 'No-muerto', Tauren: 'Tauren', Gnome: 'Gnomo', Troll: 'Trol', Skyborne: 'Cielonato' },
	frFR: { Human: 'Humain', Orc: 'Orc', Dwarf: 'Nain', NightElf: 'Elfe de la nuit', Scourge: 'Mort-vivant', Tauren: 'Tauren', Gnome: 'Gnome', Troll: 'Troll', Skyborne: 'Éolide' },
	koKR: { Human: '인간', Orc: '오크', Dwarf: '드워프', NightElf: '나이트 엘프', Scourge: '언데드', Tauren: '타우렌', Gnome: '노움', Troll: '트롤', Skyborne: '스카이본' },
	ptBR: { Human: 'Humano', Orc: 'Orc', Dwarf: 'Anão', NightElf: 'Elfo Noturno', Scourge: 'Morto-vivo', Tauren: 'Tauren', Gnome: 'Gnomo', Troll: 'Troll', Skyborne: 'Celonato' },
	ruRU: { Human: 'Человек', Orc: 'Орк', Dwarf: 'Дворф', NightElf: 'Ночной эльф', Scourge: 'Нежить', Tauren: 'Таурен', Gnome: 'Гном', Troll: 'Тролль', Skyborne: 'Небеснорожденный' },
	zhCN: { Human: '人类', Orc: '兽人', Dwarf: '矮人', NightElf: '暗夜精灵', Scourge: '亡灵', Tauren: '牛头人', Gnome: '侏儒', Troll: '巨魔', Skyborne: '天裔' },
	zhTW: { Human: '人類', Orc: '獸人', Dwarf: '矮人', NightElf: '夜精靈', Scourge: '不死族', Tauren: '牛頭人', Gnome: '地精', Troll: '食人妖', Skyborne: '天裔精靈' },
};

// addon -> { [locale]: { title, notes } }
function tocText(addon) {
	const fixed = TEXT[addon];
	if (fixed) return Object.fromEntries(LOCALE_CODES.map((l) => [l, { title: fixed.title[l], notes: fixed.notes[l] }]));
	const race = addon.startsWith(RACE_PART_PREFIX) ? addon.slice(RACE_PART_PREFIX.length) : null;
	if (race && RACE_NAMES.deDE[race]) {
		const fill = (s, l) => s.replace('%2', RACE_NAMES[l][race]);
		return Object.fromEntries(LOCALE_CODES.map((l) => [l, { title: fill(PER_RACE[l][0], l), notes: fill(PER_RACE[l][1], l) }]));
	}
	for (const [prefix, templates] of Object.entries(PER_LANGUAGE)) {
		if (!addon.startsWith(prefix)) continue;
		const pack = addon.slice(prefix.length);
		if (!LOCALE_CODES.includes(pack)) break;
		const fill = (s, l) => s.replace('%1', pack).replace('%2', LANGUAGE_NAMES[l][pack]);
		return Object.fromEntries(LOCALE_CODES.map((l) => [l, { title: fill(templates[l][0], l), notes: fill(templates[l][1], l) }]));
	}
	throw new Error(`no AddOns-list translations for ${addon} (tools/lib/i18n/toc.js)`);
}

function tocLines(addon) {
	const text = tocText(addon);
	const out = [];
	for (const l of LOCALE_CODES) out.push(`## Title-${l}: ${text[l].title}`, `## Notes-${l}: ${text[l].notes}`);
	return out;
}

const languageAddon = (locale) => `${LANGUAGE_PREFIX}${locale}`;
const retiredLanguageAddons = (locale) => [`PolestarPlus_Guides_${locale}`, `PolestarPlus_Names_${locale}`];
// The language folder's files, in load order: every writer of the folder lists both.
const LANGUAGE_FILES = ['Names.lua', 'Texts.lua'];

function languageToc(locale, iface, version) {
	const language = LOCALES[locale].language;
	return `${[
		`## Interface: ${iface}`,
		`## Title: PolestarPlus - ${language}`,
		`## Notes: Guide texts and the game's names (quests, NPCs, objects, items, instances and more) in ${language} for PolestarPlus. Loaded on demand on a ${language} client.`,
		...tocLines(languageAddon(locale)),
		'## Author: PolestarPlus',
		`## Version: ${version}`,
		'## Category: PolestarPlus',
		'## Group: PolestarPlus',
		'## LoadOnDemand: 1',
		'## Dependencies: PolestarPlus',
		'## X-PolestarPlus-Texts: guides',
		`## X-PolestarPlus-Locale: ${locale}`,
		'## X-License: GPL-3.0-only',
		`# ${GENERATED_MARKER} (Texts.lua) and \`forge data names\` (Names.lua). Do not edit: rebuild with those commands.`,
		'',
		...LANGUAGE_FILES,
	].join('\n')}\n`;
}

module.exports = { tocText, tocLines, languageAddon, languageToc, retiredLanguageAddons, LANGUAGE_PREFIX, LANGUAGE_FILES, TOC_ADDONS: Object.keys(TEXT) };
