;(function($, Lampa) {
    'use strict';

    if (window.lampa_custom_torrserver_preload) return;
    window.lampa_custom_torrserver_preload = true;

    // Допоміжна функція для отримання локалізованого слова "Піри / Peers"
    function getPeersLabel(lang) {
        if (Lampa.Lang && Lampa.Lang.translate) {
            var translated = Lampa.Lang.translate('torrents_peers') || Lampa.Lang.translate('peers');
            if (translated && translated !== 'torrents_peers' && translated !== 'peers') {
                return translated;
            }
        }
        if (lang === 'uk') return '\u041f\u0456\u0440\u0438'; // Піри
        if (lang === 'ru') return '\u041f\u0438\u0440\u044b'; // Пиры
        return 'Peers';
    }

    // 1. Реєструємо розділ і параметр з Unicode-текстом
    if (Lampa.SettingsApi) {
        Lampa.SettingsApi.addComponent({
            component: 'torr_logo_settings',
            name: 'Torr Logo',
            icon: '<svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M256 64C150 64 64 150 64 256s86 192 192 192 192-86 192-192S362 64 256 64zm0 320c-70.7 0-128-57.3-128-128s57.3-128 128-128 128 57.3 128 128-57.3 128-128 128z" fill="currentColor"/></svg>'
        });

        Lampa.SettingsApi.addParam({
            component: 'torr_logo_settings',
            param: {
                name: 'ts_preload_logo_lang',
                type: 'select',
                values: {
                    uk: '\u0423\u043a\u0440\u0430\u0457\u043d\u0441\u044c\u043a\u0430 (UA)',
                    en: 'English (EN)',
                    ru: '\u0420\u0443\u0441\u0441\u043a\u0438\u0439 (RU)'
                },
                default: 'uk'
            },
            field: {
                name: '\u041c\u043e\u0432\u0430 \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0456\u0432',
                description: '\u041e\u0431\u0435\u0440\u0456\u0442\u044c \u043f\u0440\u0456\u043e\u0440\u0438\u0442\u0435\u0442\u043d\u0443 \u043c\u043e\u0432\u0443 \u0434\u043b\u044f \u0437\u0430\u0432\u0430\u043d\u0442\u0430\u0436\u0435\u043d\u043d\u044f \u043b\u043e\u0433\u043e\u0442\u0438\u043f\u0456\u0432'
            },
            onChange: function (value) {
                Lampa.Storage.set('ts_preload_logo_lang', value);
            }
        });
    }

    // 2. Адаптивні стилі оверлею (сумісні з Safari iOS)
    var style = document.createElement('style');
    style.innerHTML = '' +
        '@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap");' +

        '@keyframes tsPulse {' +
            '0% { transform: scale(1); opacity: 0.95; }' +
            '50% { transform: scale(1.03); opacity: 1; }' +
            '100% { transform: scale(1); opacity: 0.95; }' +
        '}' +

        '.ts-poster-modal {' +
            'position: fixed !important;' +
            'top: 0 !important; left: 0 !important;' +
            'width: 100vw !important;' +
            'height: 100vh !important;' +
            'height: 100dvh !important;' +
            'z-index: 9999999 !important;' +
            'display: flex !important;' +
            'flex-direction: column !important;' +
            'justify-content: space-between !important;' +
            'align-items: center !important;' +
            'border: none !important;' +
            'border-radius: 0 !important;' +
            'box-shadow: none !important;' +
            'overflow: hidden !important;' +
            'background-color: #0d0d0d !important;' +
            'font-family: "Montserrat", "Impact", "Arial Black", sans-serif !important;' +
            'padding-bottom: max(20px, env(safe-area-inset-bottom)) !important;' +
            'box-sizing: border-box !important;' +
        '}' +
        '.ts-poster-bg-img {' +
            'position: absolute !important;' +
            'top: 0 !important; left: 0 !important;' +
            'width: 100% !important; height: 100% !important;' +
            'object-fit: cover !important;' +
            'z-index: 0 !important;' +
        '}' +
        '.ts-poster-overlay {' +
            'position: absolute !important;' +
            'top: 0 !important; left: 0 !important;' +
            'width: 100% !important; height: 100% !important;' +
            'background: radial-gradient(circle, rgba(0,0,0,0) 20%, rgba(0,0,0,0.35) 100%) !important;' +
            'z-index: 1 !important;' +
        '}' +
        '.ts-poster-content {' +
            'position: relative !important;' +
            'z-index: 2 !important;' +
            'text-align: center !important;' +
            'padding: 0 20px !important;' +
            'width: 100% !important;' +
            'flex-grow: 1 !important;' +
            'display: flex !important;' +
            'flex-direction: column !important;' +
            'align-items: center !important;' +
            'justify-content: center !important;' +
            'box-sizing: border-box !important;' +
        '}' +
        '.ts-poster-logo-img {' +
            'width: 85vw !important;' +
            'max-width: 650px !important;' +
            'max-height: 35vh !important;' +
            'object-fit: contain !important;' +
            'filter: drop-shadow(0px 8px 20px rgba(0, 0, 0, 0.95)) !important;' +
            'animation: tsPulse 2.5s ease-in-out infinite !important;' +
        '}' +
        '.ts-poster-title {' +
            'font-family: "Montserrat", "Impact", "Arial Black", sans-serif !important;' +
            'font-size: 8vw !important;' +
            'font-weight: 900 !important;' +
            'text-transform: uppercase !important;' +
            'letter-spacing: 2px !important;' +
            'color: #ffffff !important;' +
            'background: linear-gradient(to right, #ffffff var(--progress, 0%), rgba(255, 255, 255, 0.3) var(--progress, 0%)) !important;' +
            '-webkit-background-clip: text !important;' +
            'background-clip: text !important;' +
            '-webkit-text-fill-color: transparent !important;' +
            'filter: drop-shadow(0px 4px 12px rgba(0, 0, 0, 0.9)) !important;' +
            'animation: tsPulse 2.5s ease-in-out infinite !important;' +
            'display: inline-block !important;' +
            'word-break: break-word !important;' +
        '}' +
        '.ts-poster-stats {' +
            'position: relative !important;' +
            'z-index: 3 !important;' +
            'margin-bottom: 15px !important;' +
            'font-family: "Montserrat", "Trebuchet MS", sans-serif !important;' +
            'font-weight: 800 !important;' +
            'background: rgba(0, 0, 0, 0.85) !important;' +
            'border: 1px solid rgba(255, 255, 255, 0.3) !important;' +
            'padding: 8px 18px !important;' +
            'border-radius: 30px !important;' +
            'font-size: 0.95em !important;' +
            'color: #fff !important;' +
            'display: inline-block !important;' +
            'box-shadow: 0 8px 25px rgba(0, 0, 0, 0.7) !important;' +
            'letter-spacing: 1px !important;' +
            'white-space: nowrap !important;' +
        '}' +
        '@media (min-width: 768px) {' +
            '.ts-poster-title { font-size: 4.5em !important; }' +
            '.ts-poster-stats { font-size: 1.2em !important; padding: 10px 26px !important; margin-bottom: 25px !important; }' +
        '}';
    document.head.appendChild(style);

    // Функція управління кешем (ротація з лімітом у 50 елементів)
    function saveLogoToCache(key, value) {
        var cacheListKey = 'ts_preload_logo_keys_list';
        var keys = Lampa.Storage.get(cacheListKey, []);

        var index = keys.indexOf(key);
        if (index > -1) {
            keys.splice(index, 1);
        }

        while (keys.length >= 50) {
            var oldestKey = keys.shift();
            Lampa.Storage.remove(oldestKey);
        }

        keys.push(key);
        Lampa.Storage.set(cacheListKey, keys);
        Lampa.Storage.set(key, value);
    }

    // 3. Фоновий слухач картки (кешування логотипа з автоочищенням)
    Lampa.Listener.follow("full", function(ev) {
        if (ev.type !== "complite" || !ev.data || !ev.data.movie) return;

        var card = ev.data.movie;
        if (!card.id) return;

        var type = card.name ? "tv" : "movie";
        var lang = Lampa.Storage.get("ts_preload_logo_lang", "uk");
        var size = Lampa.Storage.get("logo_size", "original");
        var cacheKey = "ts_preload_logo_" + type + "_" + card.id + "_" + lang;

        if (Lampa.Storage.get(cacheKey)) return;

        var url = Lampa.TMDB.api(type + "/" + card.id + "/images?api_key=" + Lampa.TMDB.key() + "&include_image_language=" + lang + ",en,null");

        $.get(url, function(data) {
            var file = null;

            if (data && data.logos && data.logos.length > 0) {
                for (var i = 0; i < data.logos.length; i++) {
                    if (data.logos[i].iso_639_1 == lang) {
                        file = data.logos[i].file_path;
                        break;
                    }
                }
                if (!file) {
                    for (var j = 0; j < data.logos.length; j++) {
                        if (data.logos[j].iso_639_1 == "en") {
                            file = data.logos[j].file_path;
                            break;
                        }
                    }
                }
                if (!file) file = data.logos[0].file_path;
            }

            if (file) {
                var src = Lampa.TMDB.image("/t/p/" + size + file.replace(".svg", ".png"));
                saveLogoToCache(cacheKey, src);
            } else {
                saveLogoToCache(cacheKey, "none");
            }
        });
    });

    // 4. Інтеграція TorrServer
    function tsIP(){
        return (!!Lampa.Torserver && !!Lampa.Torserver.ip)
            ? Lampa.Torserver.ip()
            : Lampa.Storage.get(Lampa.Storage.field('torrserver_use_link') === 'two' ? 'torrserver_url_two' : 'torrserver_url');
    }

    if (!!Lampa.Torserver && !!Lampa.Torserver.stream && !!Lampa.Torserver.url) {
        Lampa.Torserver.stream = function(path, hash, id) {
            return Lampa.Torserver.url() + '/stream/'+ encodeURIComponent(path.split('\\').pop().split('/').pop()) +'?link=' + hash + '&index=' + id + '&play';
        };
    }

    var lampaPlay = Lampa.Player.play;
    var lampaCallback = Lampa.Player.callback;
    var lampaPlaylist = Lampa.Player.playlist;
    var lampaStat = Lampa.Player.stat;
    var player = null;

    var Player = function(data) {
        data.url = parseUrl(data.url).clearUrl + '&play';
        this.playerData = data;
        this.playList = null;
        this.statUrl = null;
        this.callback = null;
    };
    Player.prototype.setPlayList = function(playlist){
        playlist.map(function(data){data.url = parseUrl(data.url).clearUrl + '&play'});
        this.playList = playlist;
    };
    Player.prototype.setStatUrl = function(url){this.statUrl = url};
    Player.prototype.setCallback = function(callback){this.callback = callback};
    Player.prototype.play = function(){
        lampaPlay(this.playerData);
        this.playList && lampaPlaylist(this.playList);
        this.callback && lampaCallback(this.callback);
        this.statUrl && lampaStat(this.statUrl);
        player = null;
    };

    Lampa.Player.playlist = function(playlist) {
        if (player) player.setPlayList(playlist);
        else lampaPlaylist(playlist);
    };
    Lampa.Player.stat = function(url) {
        if (player) player.setStatUrl(url);
        else lampaStat(url);
    };
    Lampa.Player.callback = function(callback) {
        if (player) player.setCallback(callback);
        else lampaCallback(callback);
    };

    Lampa.Player.play = function(data) {
        if (Lampa.Storage.field('torrserver_preload')
            && data.url
            && tsIP()
            && data.url.indexOf(tsIP()) > -1
        ) preload(data);
        else lampaPlay(data);
    };

    function params(obj) {
        var prop, pairs = [];
        for (prop in obj) pairs.push(prop + (obj[prop] ? '=' + obj[prop] : ''));
        return pairs.join('&');
    }

    function parseUrl(url) {
        var m, base_url, stream, args, arg = {};
        if (!!(m = url.match(/^(https?:\/\/.+?)(\/stream\/[^?]+)\?(.+)$/i))) {
            base_url = m[1];
            stream = m[2];
            args = m[3];
            args.split('&').map(function(v){var p=v.split('=');arg[p[0]] = p[1] || null;});
            delete(arg['play']);delete(arg['preload']);delete(arg['stat']);
        }
        args = params(arg);
        return {
            clearUrl: base_url + stream + '?' + args,
            base_url: base_url,
            stream: stream,
            args: '?' + args,
            arg: arg
        };
    }

    // 5. Відображення передзавантаження
    function preload(data) {
        var u = parseUrl(data.url);
        if (!u.arg.link) return lampaPlay(data);
        player = new Player(data);
        var controller = Lampa.Controller.enabled().name;
        
        var preloadNetwork = new Lampa.Reguest();
        var statNetwork = new Lampa.Reguest();

        var act = Lampa.Activity.active() || {};
        var card = data.card || act.card || (act.component && act.component.card) || {};

        if (!card.title && !card.name && Lampa.Activity.all) {
            var all = Lampa.Activity.all();
            for (var i = all.length - 1; i >= 0; i--) {
                if (all[i].card && (all[i].card.title || all[i].card.name)) {
                    card = all[i].card;
                    break;
                }
            }
        }

        var title = card.title || card.name || card.original_title || card.original_name || 'Loading...';
        var imgPath = card.backdrop_path || card.poster_path || card.background_image || card.img || '';
        var bgUrl = '';

        if (imgPath) {
            if (imgPath.indexOf('http') === 0) {
                bgUrl = imgPath;
            } else {
                var cleanPath = imgPath.replace(/^\//, '');
                bgUrl = 'https://image.tmdb.org/t/p/original/' + cleanPath;
            }
        }

        var currentLang = Lampa.Storage.get("ts_preload_logo_lang", "uk");
        var peersText = getPeersLabel(currentLang);
        var bgHtml = bgUrl ? '<img class="ts-poster-bg-img" src="' + bgUrl + '" />' : '';

        var modalHtml = $(
            '<div class="ts-poster-modal">' +
                bgHtml +
                '<div class="ts-poster-overlay"></div>' +
                '<div class="ts-poster-content">' +
                    '<div class="ts-poster-title" id="tsp-title"></div>' +
                '</div>' +
                '<div class="ts-poster-stats" id="tsp-stats">' + peersText + ': 0 | ' + Lampa.Utils.bytesToSize(0, true) + ' | 0%</div>' +
            '</div>'
        );

        modalHtml.find('#tsp-title').text(title);
        var statsEl = modalHtml.find('#tsp-stats');

        $('body').append(modalHtml);

        var realId = card.id || card.tmdb_id || (act.movie && act.movie.id);
        if (realId) {
            var type = (card.name || card.original_name || (act.movie && act.movie.name)) ? 'tv' : 'movie';
            
            var ourCache = Lampa.Storage.get('ts_preload_logo_' + type + '_' + realId + '_' + currentLang);
            var foreignCache = Lampa.Storage.get('logo_cache_width_based_v1_' + type + '_' + realId + '_' + currentLang);
            var logoUrl = (ourCache && ourCache !== 'none') ? ourCache : ((foreignCache && foreignCache !== 'none') ? foreignCache : null);

            if (logoUrl) {
                var logoImg = $('<img class="ts-poster-logo-img" id="tsp-logo" src="' + logoUrl + '" />');
                modalHtml.find('#tsp-title').replaceWith(logoImg);
            }
        }

        function destroy() {
            preloadNetwork.clear();
            statNetwork.clear();
            modalHtml.remove();
            Lampa.Controller.toggle(controller);
        }

        function cancel(){
            if (player) {
                destroy();
                player.callback && player.callback();
                player = null;
            }
        }

        function play(){
            if (player) {
                destroy();
                player.play();
            }
        }

        Lampa.Controller.add('TS_Poster_Preload', {
            invisible: true,
            back: cancel
        });
        Lampa.Controller.toggle('TS_Poster_Preload');

        preloadNetwork.timeout(1800 * 1000);
        preloadNetwork.silent(u.clearUrl + '&preload', play, play);

        var stat = function() {
            if (!player) return;
            statNetwork.timeout(3000);
            statNetwork.silent(u.base_url + '/cache', function(data) {
                if (!player) return;
                if (data && data.Torrent) {
                    var t = data.Torrent;
                    var p = Math.floor((t.preloaded_bytes || 0) * 100 / (t.preload_size || 1));
                    var speed = Lampa.Utils.bytesToSize((t.download_speed || 0) * 8, true);
                    var peers = t.active_peers || 0;
                    var label = getPeersLabel(currentLang);

                    var currentTitle = modalHtml.find('#tsp-title');
                    if (currentTitle.length) {
                        currentTitle.css('--progress', p + '%');
                    }
                    
                    statsEl.html(label + ': ' + peers + ' | ' + speed + ' | ' + p + '%');

                    if (p >= 100) {
                        play();
                        return;
                    }
                }
                setTimeout(stat, 1000);
            }, function() {
                if (player) setTimeout(stat, 1000);
            }, JSON.stringify({action: 'get', hash: u.arg.link}));
        };

        stat();
    }
})(jQuery, Lampa);