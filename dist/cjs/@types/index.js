"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiotAPITypes = void 0;
var RiotAPITypes;
(function (RiotAPITypes) {
    RiotAPITypes.QUEUE = {
        RANKED_SOLO_5x5: "RANKED_SOLO_5x5",
        RANKED_TFT: "RANKED_TFT",
        RANKED_FLEX_SR: "RANKED_FLEX_SR",
        RANKED_FLEX_TT: "RANKED_FLEX_TT",
    };
    RiotAPITypes.TIER = {
        CHALLENGER: "CHALLENGER",
        GRANDMASTER: "GRANDMASTER",
        MASTER: "MASTER",
        DIAMOND: "DIAMOND",
        EMERALD: "EMERALD",
        PLATINUM: "PLATINUM",
        GOLD: "GOLD",
        SILVER: "SILVER",
        BRONZE: "BRONZE",
        IRON: "IRON",
    };
    RiotAPITypes.TFT_TIER = {
        DIAMOND: "DIAMOND",
        PLATINUM: "PLATINUM",
        GOLD: "GOLD",
        SILVER: "SILVER",
        BRONZE: "BRONZE",
        IRON: "IRON",
    };
    RiotAPITypes.DIVISION = {
        I: "I",
        II: "II",
        III: "III",
        IV: "IV",
    };
    RiotAPITypes.VAL_QUEUE = {
        COMPETITIVE: "competitive",
        UNRATED: "unrated",
        SPIKERUSH: "spikerush",
        TOURNAMENTMODE: "tournamentmode",
        DEATHMATCH: "deathmatch",
        ONEFA: "onefa",
        GGTEAM: "ggteam",
    };
    let METHOD_KEY;
    (function (METHOD_KEY) {
        let ACCOUNT;
        (function (ACCOUNT) {
            ACCOUNT.GET_BY_PUUID = "ACCOUNT.GET_BY_PUUID";
            ACCOUNT.GET_BY_RIOT_ID = "ACCOUNT.GET_BY_RIOT_ID";
            ACCOUNT.GET_BY_ACCESS_TOKEN = "ACCOUNT.GET_BY_ACCESS_TOKEN";
            ACCOUNT.GET_ACTIVE_SHARD_FOR_PLAYER = "ACCOUNT.GET_ACTIVE_SHARD_FOR_PLAYER";
        })(ACCOUNT = METHOD_KEY.ACCOUNT || (METHOD_KEY.ACCOUNT = {}));
        let CHAMPION_MASTERY;
        (function (CHAMPION_MASTERY) {
            CHAMPION_MASTERY.GET_ALL_CHAMPIONS = "CHAMPION_MASTERY.GET_ALL_CHAMPIONS";
            CHAMPION_MASTERY.GET_CHAMPION_MASTERY = "CHAMPION_MASTERY.GET_CHAMPION_MASTERY";
            CHAMPION_MASTERY.GET_TOP_CHAMPIONS = "CHAMPION_MASTERY.GET_TOP_CHAMPIONS";
            CHAMPION_MASTERY.GET_CHAMPION_MASTERY_SCORE = "CHAMPION_MASTERY.GET_CHAMPION_MASTERY_SCORE";
        })(CHAMPION_MASTERY = METHOD_KEY.CHAMPION_MASTERY || (METHOD_KEY.CHAMPION_MASTERY = {}));
        let CHAMPION;
        (function (CHAMPION) {
            CHAMPION.GET_CHAMPION_ROTATIONS = "CHAMPION.GET_CHAMPION_ROTATIONS";
        })(CHAMPION = METHOD_KEY.CHAMPION || (METHOD_KEY.CHAMPION = {}));
        let CLASH;
        (function (CLASH) {
            CLASH.GET_PLAYERS_BY_SUMMONER = "CLASH.GET_PLAYERS_BY_SUMMONER";
            CLASH.GET_TEAM = "CLASH.GET_TEAM";
            CLASH.GET_TOURNAMENTS = "CLASH.GET_TOURNAMENTS";
            CLASH.GET_TOURNAMENT = "CLASH.GET_TOURNAMENT";
            CLASH.GET_TOURNAMENT_TEAM = "CLASH.GET_TOURNAMENT_TEAM";
        })(CLASH = METHOD_KEY.CLASH || (METHOD_KEY.CLASH = {}));
        let LEAGUE_EXP;
        (function (LEAGUE_EXP) {
            LEAGUE_EXP.GET_LEAGUE_ENTRIES = "LEAGUE_EXP.GET_LEAGUE_ENTRIES";
        })(LEAGUE_EXP = METHOD_KEY.LEAGUE_EXP || (METHOD_KEY.LEAGUE_EXP = {}));
        let LEAGUE;
        (function (LEAGUE) {
            LEAGUE.GET_CHALLENGER_BY_QUEUE = "LEAGUE.GET_CHALLENGER_BY_QUEUE";
            LEAGUE.GET_ENTRIES_BY_PUUID = "LEAGUE.GET_ENTRIES_BY_PUUID";
            LEAGUE.GET_ALL_ENTRIES = "LEAGUE.GET_ALL_ENTRIES";
            LEAGUE.GET_GRANDMASTER_BY_QUEUE = "LEAGUE.GET_GRANDMASTER_BY_QUEUE";
            LEAGUE.GET_LEAGUE_BY_ID = "LEAGUE.GET_LEAGUE_BY_ID";
            LEAGUE.GET_MASTER_BY_QUEUE = "LEAGUE.GET_MASTER_BY_QUEUE";
        })(LEAGUE = METHOD_KEY.LEAGUE || (METHOD_KEY.LEAGUE = {}));
        let LOL_CHALLENGES;
        (function (LOL_CHALLENGES) {
            LOL_CHALLENGES.GET_CONFIG = "LOL_CHALLENGES.GET_CONFIG";
            LOL_CHALLENGES.GET_PERCENTILES = "LOL_CHALLENGES.GET_PERCENTILES";
            LOL_CHALLENGES.GET_CONFIG_BY_ID = "LOL_CHALLENGES.GET_CONFIG_BY_ID";
            LOL_CHALLENGES.GET_LEADERBOARD_BY_ID = "LOL_CHALLENGES.GET_LEADERBOARD_BY_ID";
            LOL_CHALLENGES.GET_PERCENTILES_BY_ID = "LOL_CHALLENGES.GET_PERCENTILES_BY_ID";
            LOL_CHALLENGES.GET_PLAYER_DATA_BY_PUUID = "LOL_CHALLENGES.GET_PLAYER_DATA_BY_PUUID";
        })(LOL_CHALLENGES = METHOD_KEY.LOL_CHALLENGES || (METHOD_KEY.LOL_CHALLENGES = {}));
        let LOL_STATUS;
        (function (LOL_STATUS) {
            LOL_STATUS.GET_PLATFORM_DATA = "LOL_STATUS.GET_PLATFORM_DATA";
        })(LOL_STATUS = METHOD_KEY.LOL_STATUS || (METHOD_KEY.LOL_STATUS = {}));
        let LOR_DECK;
        (function (LOR_DECK) {
            LOR_DECK.GET_DECKS_FOR_PLAYER = "LOR_DECK.GET_DECKS_FOR_PLAYER";
            LOR_DECK.POST_CREATE_DECK_FOR_PLAYER = "LOR_DECK.POST_CREATE_DECK_FOR_PLAYER";
        })(LOR_DECK = METHOD_KEY.LOR_DECK || (METHOD_KEY.LOR_DECK = {}));
        let LOR_INVENTORY;
        (function (LOR_INVENTORY) {
            LOR_INVENTORY.GET_CARDS_OWNED_BY_PLAYER = "LOR_INVENTORY.GET_CARDS_OWNED_BY_PLAYER";
        })(LOR_INVENTORY = METHOD_KEY.LOR_INVENTORY || (METHOD_KEY.LOR_INVENTORY = {}));
        let LOR_MATCH;
        (function (LOR_MATCH) {
            LOR_MATCH.GET_MATCH_IDS_BY_PUUID = "LOR_MATCH.GET_MATCH_IDS_BY_PUUID";
            LOR_MATCH.GET_MATCH_BY_ID = "LOR_MATCH.GET_MATCH_BY_ID";
        })(LOR_MATCH = METHOD_KEY.LOR_MATCH || (METHOD_KEY.LOR_MATCH = {}));
        let LOR_RANKED;
        (function (LOR_RANKED) {
            LOR_RANKED.GET_MASTER_TIER = "LOR_RANKED.GET_MASTER_TIER";
        })(LOR_RANKED = METHOD_KEY.LOR_RANKED || (METHOD_KEY.LOR_RANKED = {}));
        let LOR_STATUS_V1;
        (function (LOR_STATUS_V1) {
            LOR_STATUS_V1.GET_PLATFORM_DATA = "LOR_STATUS_V1.GET_PLATFORM_DATA";
        })(LOR_STATUS_V1 = METHOD_KEY.LOR_STATUS_V1 || (METHOD_KEY.LOR_STATUS_V1 = {}));
        let MATCH_V5;
        (function (MATCH_V5) {
            MATCH_V5.GET_IDS_BY_PUUID = "MATCH_V5.GET_IDS_BY_PUUID";
            MATCH_V5.GET_MATCH_BY_ID = "MATCH_V5.GET_MATCH_BY_ID";
            MATCH_V5.GET_MATCH_TIMELINE_BY_ID = "MATCH_V5.GET_MATCH_TIMELINE_BY_ID";
        })(MATCH_V5 = METHOD_KEY.MATCH_V5 || (METHOD_KEY.MATCH_V5 = {}));
        let SPECTATOR_TFT_V5;
        (function (SPECTATOR_TFT_V5) {
            SPECTATOR_TFT_V5.GET_GAME_BY_PUUID = "SPECTATOR_TFT_V5.GET_GAME_BY_PUUID";
            SPECTATOR_TFT_V5.GET_FEATURED_GAMES = "SPECTATOR_TFT_V5.GET_FEATURED_GAMES";
        })(SPECTATOR_TFT_V5 = METHOD_KEY.SPECTATOR_TFT_V5 || (METHOD_KEY.SPECTATOR_TFT_V5 = {}));
        let SPECTATOR;
        (function (SPECTATOR) {
            SPECTATOR.GET_GAME_BY_SUMMONER_ID = "SPECTATOR.GET_GAME_BY_SUMMONER_ID";
            SPECTATOR.GET_FEATURED_GAMES = "SPECTATOR.GET_FEATURED_GAMES";
        })(SPECTATOR = METHOD_KEY.SPECTATOR || (METHOD_KEY.SPECTATOR = {}));
        let SUMMONER;
        (function (SUMMONER) {
            SUMMONER.GET_BY_RSO_PUUID = "SUMMONER.GET_BY_RSO_PUUID";
            SUMMONER.GET_BY_ACCOUNT_ID = "SUMMONER.GET_BY_ACCOUNT_ID";
            SUMMONER.GET_BY_PUUID = "SUMMONER.GET_BY_PUUID";
            SUMMONER.GET_BY_SUMMONER_ID = "SUMMONER.GET_BY_SUMMONER_ID";
            SUMMONER.GET_BY_ACCESS_TOKEN = "SUMMONER.GET_BY_ACCESS_TOKEN";
        })(SUMMONER = METHOD_KEY.SUMMONER || (METHOD_KEY.SUMMONER = {}));
        let TFT_LEAGUE;
        (function (TFT_LEAGUE) {
            TFT_LEAGUE.GET_CHALLENGER = "TFT_LEAGUE.GET_CHALLENGER";
            TFT_LEAGUE.GET_ENTRIES_BY_SUMMONER = "TFT_LEAGUE.GET_ENTRIES_BY_SUMMONER";
            TFT_LEAGUE.GET_ALL_ENTRIES = "TFT_LEAGUE.GET_ALL_ENTRIES";
            TFT_LEAGUE.GET_GRANDMASTER = "TFT_LEAGUE.GET_GRANDMASTER";
            TFT_LEAGUE.GET_LEAGUE_BY_ID = "TFT_LEAGUE.GET_LEAGUE_BY_ID";
            TFT_LEAGUE.GET_MASTER = "TFT_LEAGUE.GET_MASTER";
            TFT_LEAGUE.GET_TOP_RATED_LADDER_BY_QUEUE = "TFT_LEAGUE.GET_TOP_RATED_LADDER_BY_QUEUE";
        })(TFT_LEAGUE = METHOD_KEY.TFT_LEAGUE || (METHOD_KEY.TFT_LEAGUE = {}));
        let TFT_MATCH;
        (function (TFT_MATCH) {
            TFT_MATCH.GET_MATCH_IDS_BY_PUUID = "TFT_MATCH.GET_MATCH_IDS_BY_PUUID";
            TFT_MATCH.GET_MATCH_BY_ID = "TFT_MATCH.GET_MATCH_BY_ID";
        })(TFT_MATCH = METHOD_KEY.TFT_MATCH || (METHOD_KEY.TFT_MATCH = {}));
        let TFT_STATUS_V1;
        (function (TFT_STATUS_V1) {
            TFT_STATUS_V1.GET_PLATFORM_DATA = "TFT_STATUS_V1.GET_PLATFORM_DATA";
        })(TFT_STATUS_V1 = METHOD_KEY.TFT_STATUS_V1 || (METHOD_KEY.TFT_STATUS_V1 = {}));
        let TFT_SUMMONER;
        (function (TFT_SUMMONER) {
            TFT_SUMMONER.GET_BY_ACCOUNT_ID = "TFT_SUMMONER.GET_BY_ACCOUNT_ID";
            TFT_SUMMONER.GET_BY_ACCESS_TOKEN = "TFT_SUMMONER.GET_BY_ACCESS_TOKEN";
            TFT_SUMMONER.GET_BY_PUUID = "TFT_SUMMONER.GET_BY_PUUID";
            TFT_SUMMONER.GET_BY_SUMMONER_ID = "TFT_SUMMONER.GET_BY_SUMMONER_ID";
        })(TFT_SUMMONER = METHOD_KEY.TFT_SUMMONER || (METHOD_KEY.TFT_SUMMONER = {}));
        let TOURNAMENT_STUB_V5;
        (function (TOURNAMENT_STUB_V5) {
            TOURNAMENT_STUB_V5.POST_CREATE_CODES = "TOURNAMENT_STUB_V5.POST_CREATE_CODES";
            TOURNAMENT_STUB_V5.GET_TOURNAMENT_BY_CODE = "TOURNAMENT_STUB_V5.GET_TOURNAMENT_BY_CODE";
            TOURNAMENT_STUB_V5.GET_LOBBY_EVENTS_BY_TOURNAMENT_CODE = "TOURNAMENT_STUB_V5.GET_LOBBY_EVENTS_BY_TOURNAMENT_CODE";
            TOURNAMENT_STUB_V5.POST_CREATE_PROVIDER = "TOURNAMENT_STUB_V5.POST_CREATE_PROVIDER";
            TOURNAMENT_STUB_V5.POST_CREATE_TOURNAMENT = "TOURNAMENT_STUB_V5.POST_CREATE_TOURNAMENT";
        })(TOURNAMENT_STUB_V5 = METHOD_KEY.TOURNAMENT_STUB_V5 || (METHOD_KEY.TOURNAMENT_STUB_V5 = {}));
        let TOURNAMENT_V5;
        (function (TOURNAMENT_V5) {
            TOURNAMENT_V5.POST_CREATE_CODES = "TOURNAMENT_V5.POST_CREATE_CODES";
            TOURNAMENT_V5.GET_TOURNAMENT_BY_CODE = "TOURNAMENT_V5.GET_TOURNAMENT_BY_CODE";
            TOURNAMENT_V5.PUT_TOURNAMENT_CODE = "TOURNAMENT_V5.PUT_TOURNAMENT_CODE";
            TOURNAMENT_V5.GET_TOURNAMENT_GAME_DETAILS = "TOURNAMENT_V5.GET_TOURNAMENT_GAME_DETAILS";
            TOURNAMENT_V5.GET_LOBBY_EVENTS_BY_TOURNAMENT_CODE = "TOURNAMENT_V5.GET_LOBBY_EVENTS_BY_TOURNAMENT_CODE";
            TOURNAMENT_V5.POST_CREATE_PROVIDER = "TOURNAMENT_V5.POST_CREATE_PROVIDER";
            TOURNAMENT_V5.POST_CREATE_TOURNAMENT = "TOURNAMENT_V5.POST_CREATE_TOURNAMENT";
        })(TOURNAMENT_V5 = METHOD_KEY.TOURNAMENT_V5 || (METHOD_KEY.TOURNAMENT_V5 = {}));
        let VAL_CONTENT;
        (function (VAL_CONTENT) {
            VAL_CONTENT.GET_CONTENT = "VAL_CONTENT.GET_CONTENT";
        })(VAL_CONTENT = METHOD_KEY.VAL_CONTENT || (METHOD_KEY.VAL_CONTENT = {}));
        let VAL_MATCH;
        (function (VAL_MATCH) {
            VAL_MATCH.GET_MATCH_BY_ID = "VAL_MATCH.GET_MATCH_BY_ID";
            VAL_MATCH.GET_MATCHLIST_BY_PUUID = "VAL_MATCH.GET_MATCHLIST_BY_PUUID";
            VAL_MATCH.GET_RECENT_MATCHES_BY_QUEUE = "VAL_MATCH.GET_RECENT_MATCHES_BY_QUEUE";
        })(VAL_MATCH = METHOD_KEY.VAL_MATCH || (METHOD_KEY.VAL_MATCH = {}));
        let VAL_RANKED;
        (function (VAL_RANKED) {
            VAL_RANKED.GET_LEADERBOARD_BY_QUEUE = "VAL_RANKED.GET_LEADERBOARD_BY_QUEUE";
        })(VAL_RANKED = METHOD_KEY.VAL_RANKED || (METHOD_KEY.VAL_RANKED = {}));
        let VAL_STATUS_V1;
        (function (VAL_STATUS_V1) {
            VAL_STATUS_V1.GET_PLATFORM_DATA = "VAL_STATUS_V1.GET_PLATFORM_DATA";
        })(VAL_STATUS_V1 = METHOD_KEY.VAL_STATUS_V1 || (METHOD_KEY.VAL_STATUS_V1 = {}));
    })(METHOD_KEY = RiotAPITypes.METHOD_KEY || (RiotAPITypes.METHOD_KEY = {}));
    let LolChallenges;
    (function (LolChallenges) {
        LolChallenges.lolChallengeState = {
            DISABLED: "DISABLED", // Not visible and not calculated
            HIDDEN: "HIDDEN", // visible but calculated
            ENABLED: "ENABLED", // visible and calculated
            ARCHIVED: "ARCHIVED", // visible, but not calculated
        };
        LolChallenges.lolChallengeTracking = {
            LIFETIME: "LIFETIME", // stats are incremented without reset
            SEASON: "SEASON", // stats are accumulated by season and reset at the beginning of new season
        };
        LolChallenges.lolChallengeCategory = {
            VETERANCY: "VETERANCY",
            IMAGINATION: "IMAGINATION",
            COLLECTION: "COLLECTION",
            EXPERTISE: "EXPERTISE",
            TEAMWORK: "TEAMWORK",
        };
    })(LolChallenges = RiotAPITypes.LolChallenges || (RiotAPITypes.LolChallenges = {}));
    let MatchV5;
    (function (MatchV5) {
        MatchV5.MatchType = {
            Ranked: "ranked",
            Normal: "normal",
            Tourney: "tourney",
            Tutorial: "tutorial",
        };
    })(MatchV5 = RiotAPITypes.MatchV5 || (RiotAPITypes.MatchV5 = {}));
    let TftLeague;
    (function (TftLeague) {
        TftLeague.RatedTier = {
            ORANGE: "ORANGE",
            PURPLE: "PURPLE",
            BLUE: "BLUE",
            GREEN: "GREEN",
            GRAY: "GRAY",
        };
    })(TftLeague = RiotAPITypes.TftLeague || (RiotAPITypes.TftLeague = {}));
    let TournamentV5;
    (function (TournamentV5) {
        TournamentV5.REGION = {
            BR: "BR",
            EUNE: "EUNE",
            EUW: "EUW",
            JP: "JP",
            LAN: "LAN",
            LAS: "LAS",
            NA: "NA",
            OCE: "OCE",
            PBE: "PBE",
            RU: "RU",
            TR: "TR",
            KR: "KR",
        };
        TournamentV5.PICKTYPE = {
            BLIND_PICK: "BLIND_PICK",
            DRAFT_MODE: "DRAFT_MODE",
            ALL_RANDOM: "ALL_RANDOM",
            TOURNAMENT_DRAFT: "TOURNAMENT_DRAFT",
        };
        TournamentV5.MAPTYPE = {
            SUMMONERS_RIFT: "SUMMONERS_RIFT",
            HOWLING_ABYSS: "HOWLING_ABYSS",
        };
        TournamentV5.SPECTATORTYPE = {
            NONE: "NONE",
            LOBBYONLY: "LOBBYONLY",
            ALL: "ALL",
        };
    })(TournamentV5 = RiotAPITypes.TournamentV5 || (RiotAPITypes.TournamentV5 = {}));
    let DDragon;
    (function (DDragon) {
        DDragon.REALM = {
            na: "na",
            euw: "euw",
            eune: "eune",
            br: "br",
            jp: "jp",
            kr: "kr",
            oce: "oce",
            lan: "lan",
            las: "las",
            ru: "ru",
            tr: "tr",
        };
        DDragon.LOCALE = {
            cs_CZ: "cs_CZ", // Czech (Czech Republic)
            el_GR: "el_GR", // Greek (Greece)
            pl_PL: "pl_PL", // Polish (Poland)
            ro_RO: "ro_RO", // Romanian (Romania)
            hu_HU: "hu_HU", // Hungarian (Hungary)
            en_GB: "en_GB", // English (United Kingdom)
            de_DE: "de_DE", // German (Germany)
            es_ES: "es_ES", // Spanish (Spain)
            it_IT: "it_IT", // Italian (Italy)
            fr_FR: "fr_FR", // French (France)
            ja_JP: "ja_JP", // Japanese (Japan)
            ko_KR: "ko_KR", // Korean (Korea)
            es_MX: "es_MX", // Spanish (Mexico)
            es_AR: "es_AR", // Spanish (Argentina)
            pt_BR: "pt_BR", // Portuguese (Brazil)
            en_US: "en_US", // English (United States)
            en_AU: "en_AU", // English (Australia)
            ru_RU: "ru_RU", // Russian (Russia)
            tr_TR: "tr_TR", // Turkish (Turkey)
            ms_MY: "ms_MY", // Malay (Malaysia)
            en_PH: "en_PH", // English (Republic of the Philippines)
            en_SG: "en_SG", // English (Singapore)
            th_TH: "th_TH", // Thai (Thailand)
            vi_VN: "vi_VN", // Vietnamese (Viet Nam)
            id_ID: "id_ID", // Indonesian (Indonesia)
            zh_MY: "zh_MY", // Chinese (Malaysia)
            zh_CN: "zh_CN", // Chinese (China)
            zh_TW: "zh_TW", // Chinese (Taiwan)
        };
    })(DDragon = RiotAPITypes.DDragon || (RiotAPITypes.DDragon = {}));
})(RiotAPITypes || (exports.RiotAPITypes = RiotAPITypes = {}));
