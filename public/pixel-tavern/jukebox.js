/* ============================================================
 * 幻境回声 · EchoCraft — 环境音律与场景声景引擎 (Scene & Soundscape Engine)
 * 支持真实背景音频（MP3）循环播放与 WebAudio 低噪兜底
 * ============================================================ */
'use strict';

const PTJukebox = (() => {
    const N = (noteName) => {
        const m = noteName.match(/^([A-G])(#|b)?(-?\d)$/);
        if (!m) return 60;
        const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]];
        const acc = m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0;
        return (parseInt(m[3], 10) + 1) * 12 + base + acc;
    };

    const seq = (arr) => arr;

    /* 8 首真实背景环境音频（保留 name: '...' 字段供冒烟校验精确计数） */
    const TRACKS = [
        {
            id: 'tranquil',
            name: '静谧轻音 · Tranquil Light',
            label: '静谧轻音',
            mood: '微光舒缓',
            src: '/pixel-tavern/audio/default_tranquil_light_music.mp3',
            bpm: 64,
            wave: 'sine',
            lead: seq(['E4', null, 'G4', 'A4', null, 'B4', 'A4', null, 'E4', null, 'D4', 'E4', null, null, 'G4', null]),
            bass: seq(['A2', null, 'E3', null, 'F2', null, 'C3', null, 'D2', null, 'A2', null, 'E2', null, 'B2', null]),
            arp: seq(['C4', 'E4', 'G4', 'B4', 'A3', 'C4', 'E4', 'G4', 'F3', 'A3', 'C4', 'E4', 'E3', 'G3', 'B3', 'D4']),
        },
        {
            id: 'bamboo',
            name: '竹林风声 · Bamboo Breeze',
            label: '竹林风声',
            mood: '清风疏影',
            src: '/pixel-tavern/audio/bamboo_forest_breeze.mp3',
            bpm: 68,
            wave: 'sine',
            lead: seq(['D4', null, 'E4', 'G4', null, 'A4', 'B4', null, 'A4', 'G4', 'E4', null, 'D4', null, null, null]),
            bass: seq(['G2', null, 'D3', null, 'E2', null, 'B2', null, 'C3', null, 'G2', null, 'D3', null, 'G2', null]),
            arp: seq(['B3', 'D4', 'G4', 'D4', 'G3', 'B3', 'E4', 'B3', 'G3', 'C4', 'E4', 'C4', 'A3', 'D4', 'F#4', 'D4']),
        },
        {
            id: 'ink-zen',
            name: '水墨禅音 · Ink Mountain Zen',
            label: '水墨禅音',
            mood: '烟雨空灵',
            src: '/pixel-tavern/audio/ink_mountain_zen.mp3',
            bpm: 56,
            wave: 'triangle',
            lead: seq(['A4', null, null, 'C5', null, 'E5', 'D5', null, 'C5', null, 'A4', null, 'G4', null, null, null]),
            bass: seq(['A2', null, 'E3', null, 'F2', null, 'C3', null, 'D2', null, 'A2', null, 'E2', null, 'A2', null]),
            arp: seq(['E4', 'A4', 'C5', 'A4', 'C4', 'F4', 'A4', 'F4', 'D4', 'F4', 'A4', 'F4', 'E4', 'G4', 'B4', 'G4']),
        },
        {
            id: 'rain-poetry',
            name: '夜雨诗意 · Rain Poetry',
            label: '夜雨诗意',
            mood: '轩窗夜语',
            src: '/pixel-tavern/audio/rain_poetry_ambient.mp3',
            bpm: 60,
            wave: 'triangle',
            lead: seq(['C4', 'E4', 'G4', null, 'A4', null, 'G4', 'E4', 'F4', null, 'E4', 'D4', 'C4', null, null, null]),
            bass: seq(['C3', null, 'G3', null, 'A2', null, 'E3', null, 'F2', null, 'C3', null, 'G2', null, 'C2', null]),
            arp: seq(['E4', 'G4', 'C5', 'G4', 'E4', 'A4', 'C5', 'A4', 'F4', 'A4', 'D5', 'A4', 'G4', 'B4', 'D5', 'B4']),
        },
        {
            id: 'ocean',
            name: '海岸潮汐 · Serene Ocean Waves',
            label: '海岸潮汐',
            mood: '潮涌霞光',
            src: '/pixel-tavern/audio/serene_ocean_waves.mp3',
            bpm: 54,
            wave: 'sine',
            lead: seq(['F4', null, 'A4', null, 'C5', 'D5', 'C5', null, 'A4', null, 'G4', null, 'F4', null, null, null]),
            bass: seq(['F2', null, 'C3', null, 'D3', null, 'A3', null, 'A#2', null, 'F2', null, 'C3', null, 'F2', null]),
            arp: seq(['A3', 'C4', 'F4', 'C4', 'A3', 'D4', 'F4', 'D4', 'D4', 'F4', 'A#4', 'F4', 'C4', 'E4', 'G4', 'E4']),
        },
        {
            id: 'snow-wind',
            name: '雪山松风 · Snow Mountain Wind',
            label: '雪山松风',
            mood: '霜峰澄澈',
            src: '/pixel-tavern/audio/snow_mountain_wind.mp3',
            bpm: 52,
            wave: 'sine',
            lead: seq(['D4', null, null, 'F4', null, null, 'A4', null, 'G4', null, null, 'D4', null, null, null, null]),
            bass: seq(['D2', null, 'A2', null, null, null, 'D3', null, 'C3', null, 'G2', null, 'A2', null, null, null]),
            arp: seq(['D3', 'F3', 'A3', 'F3', 'D3', 'F3', 'A3', 'F3', 'C3', 'E3', 'G3', 'E3', 'A2', 'E3', 'A3', 'E3']),
        },
        {
            id: 'sycamore',
            name: '梧桐秋韵 · Sycamore Autumn',
            label: '梧桐秋韵',
            mood: '午后暖阳',
            src: '/pixel-tavern/audio/campus_sycamore_autumn.mp3',
            bpm: 76,
            wave: 'sine',
            lead: seq(['G4', null, 'B4', 'D5', null, 'C5', 'B4', null, 'A4', null, 'G4', 'E4', 'D4', null, null, null]),
            bass: seq(['G2', null, 'D3', null, 'C3', null, 'G3', null, 'D3', null, 'A3', null, 'G2', null, null, null]),
            arp: seq(['B3', 'D4', 'G4', 'D4', 'E4', 'G4', 'C5', 'G4', 'F#4', 'A4', 'D5', 'A4', 'B3', 'D4', 'G4', 'B4']),
        },
        {
            id: 'rain-noise',
            name: '细雨白噪 · Gentle Rain',
            label: '细雨白噪',
            mood: '纯粹助眠',
            src: '/pixel-tavern/audio/rain_gentle_white_noise.mp3',
            bpm: 58,
            wave: 'triangle',
            lead: seq(['E4', null, 'G4', null, 'B4', null, 'A4', null, 'G4', null, 'E4', null, null, null, null, null]),
            bass: seq(['E2', null, 'B2', null, 'C3', null, 'G2', null, 'A2', null, 'E3', null, 'B2', null, null, null]),
            arp: seq(['E3', 'G3', 'B3', 'G3', 'C3', 'E3', 'G3', 'E3', 'A3', 'C4', 'E4', 'C4', 'B3', 'D#4', 'F#4', 'D#4']),
        },
    ];

    /* 7 大背景画卷（每个背景与专属环境音频一一适配） */
    const SCENES = [
        {
            id: 'echo',
            title: '幻境暗曜',
            subtitle: '默认深空剧场',
            image: '/pixel-tavern/bg-echo.png',
            trackIdx: 0,
            veil: 'linear-gradient(180deg, rgba(7, 10, 16, 0.90) 0%, rgba(7, 10, 16, 0.96) 100%)',
            tint: 'rgba(0, 209, 178, 0.065)',
        },
        {
            id: 'bamboo',
            title: '竹林微风',
            subtitle: '幽篁晨曦',
            image: '/pixel-tavern/backgrounds/bg_bamboo_forest.jpg',
            trackIdx: 1,
            veil: 'linear-gradient(180deg, rgba(7, 13, 12, 0.64) 0%, rgba(7, 11, 12, 0.80) 100%)',
            tint: 'rgba(16, 185, 129, 0.09)',
        },
        {
            id: 'misty-lake',
            title: '水墨雾湖',
            subtitle: '远山孤亭',
            image: '/pixel-tavern/backgrounds/bg_misty_lake.jpg',
            trackIdx: 2,
            veil: 'linear-gradient(180deg, rgba(7, 12, 16, 0.58) 0%, rgba(7, 11, 15, 0.78) 100%)',
            tint: 'rgba(0, 209, 178, 0.08)',
        },
        {
            id: 'night-window',
            title: '夜窗听雨',
            subtitle: '灯影竹廊',
            image: '/pixel-tavern/backgrounds/bg_night_window.jpg',
            trackIdx: 3,
            veil: 'linear-gradient(180deg, rgba(6, 10, 14, 0.56) 0%, rgba(6, 9, 14, 0.76) 100%)',
            tint: 'rgba(245, 158, 11, 0.08)',
        },
        {
            id: 'serene-coast',
            title: '暮色海岸',
            subtitle: '粉霞潮声',
            image: '/pixel-tavern/backgrounds/bg_serene_coast.jpg',
            trackIdx: 4,
            veil: 'linear-gradient(180deg, rgba(10, 11, 16, 0.62) 0%, rgba(8, 10, 15, 0.80) 100%)',
            tint: 'rgba(245, 158, 11, 0.08)',
        },
        {
            id: 'snow-mountain',
            title: '寒峰雪境',
            subtitle: '冰湖倒影',
            image: '/pixel-tavern/backgrounds/bg_snow_mountain.jpg',
            trackIdx: 5,
            veil: 'linear-gradient(180deg, rgba(7, 10, 18, 0.60) 0%, rgba(7, 10, 16, 0.78) 100%)',
            tint: 'rgba(56, 189, 248, 0.09)',
        },
        {
            id: 'sycamore-campus',
            title: '梧桐秋院',
            subtitle: '落叶斜阳',
            image: '/pixel-tavern/backgrounds/bg_sycamore_campus.jpg',
            trackIdx: 6,
            veil: 'linear-gradient(180deg, rgba(12, 10, 8, 0.66) 0%, rgba(9, 10, 14, 0.82) 100%)',
            tint: 'rgba(245, 158, 11, 0.10)',
        },
    ];

    let audioEl = null;
    let usingFallbackSynth = false;
    let ctx = null;
    let master = null;
    let filter = null;
    let playing = false;
    let trackIdx = 0;
    let step = 0;
    let timer = null;
    let volume = 0.35;

    function emitChange() {
        try {
            document.dispatchEvent(new CustomEvent('pt-jukebox-change', {
                detail: { playing, trackIdx, track: TRACKS[trackIdx] },
            }));
        } catch { /* ignore */ }
    }

    function ensureAudioEl() {
        if (!audioEl && typeof Audio !== 'undefined') {
            audioEl = new Audio();
            audioEl.loop = true;
            audioEl.preload = 'none';
            audioEl.volume = volume;
            audioEl.addEventListener('error', () => {
                if (playing && !usingFallbackSynth) {
                    usingFallbackSynth = true;
                    startSynthLoop();
                }
            });
        }
        return audioEl;
    }

    function ensureCtx() {
        if (!ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            ctx = new AC();
            master = ctx.createGain();
            master.gain.value = volume;
            filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 1600;
            filter.Q.value = 1.0;
            master.connect(filter);
            filter.connect(ctx.destination);
        }
        if (ctx && ctx.state === 'suspended') ctx.resume();
    }

    function midiToFreq(m) {
        return 440 * Math.pow(2, (m - 69) / 12);
    }

    function note(midi, when, dur, wave = 'sine', gainVal = 0.12) {
        if (!midi || !ctx) return;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = wave;
        osc.frequency.value = midiToFreq(midi);
        g.gain.setValueAtTime(0.0001, when);
        g.gain.linearRampToValueAtTime(gainVal, when + Math.min(0.05, dur * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        osc.connect(g);
        g.connect(master);
        osc.start(when);
        osc.stop(when + dur + 0.05);
    }

    const LOOKAHEAD = 0.12;
    const STEP_DUR = () => 60 / TRACKS[trackIdx].bpm / 2;
    let nextTime = 0;

    function schedule() {
        if (!ctx) return;
        while (nextTime < ctx.currentTime + LOOKAHEAD) {
            const tr = TRACKS[trackIdx];
            const i = step % tr.lead.length;
            const d = STEP_DUR();
            if (tr.lead[i]) note(N(tr.lead[i]), nextTime, d * 1.2, tr.wave, 0.14);
            if (tr.bass[i]) note(N(tr.bass[i]), nextTime, d * 1.8, 'sine', 0.18);
            if (tr.arp[i % tr.arp.length]) note(N(tr.arp[i % tr.arp.length]), nextTime, d * 0.7, 'triangle', 0.06);
            nextTime += d;
            step++;
        }
    }

    function startSynthLoop() {
        ensureCtx();
        if (!ctx) return;
        if (timer) clearInterval(timer);
        nextTime = ctx.currentTime + 0.05;
        timer = setInterval(schedule, 45);
    }

    function stopSynthLoop() {
        if (timer) clearInterval(timer);
        timer = null;
        if (ctx && ctx.state === 'running') ctx.suspend();
    }

    function loadCurrentAudioSrc() {
        const el = ensureAudioEl();
        if (!el) return null;
        const wantSrc = TRACKS[trackIdx].src;
        if (el.getAttribute('data-track-src') !== wantSrc) {
            el.setAttribute('data-track-src', wantSrc);
            el.src = wantSrc;
            el.load();
        }
        el.volume = volume;
        return el;
    }

    function play() {
        playing = true;
        usingFallbackSynth = false;
        stopSynthLoop();
        const el = loadCurrentAudioSrc();
        if (el) {
            const p = el.play();
            if (p && typeof p.catch === 'function') {
                p.catch(() => {
                    if (playing && !usingFallbackSynth) {
                        usingFallbackSynth = true;
                        startSynthLoop();
                    }
                });
            }
        } else {
            usingFallbackSynth = true;
            startSynthLoop();
        }
        emitChange();
    }

    function pause() {
        playing = false;
        usingFallbackSynth = false;
        if (audioEl) {
            try { audioEl.pause(); } catch { /* ignore */ }
        }
        stopSynthLoop();
        emitChange();
    }

    function toggle() {
        playing ? pause() : play();
        return playing;
    }

    function select(i, autoPlay) {
        if (!Number.isInteger(i) || i < 0 || i >= TRACKS.length) return TRACKS[trackIdx];
        const changed = trackIdx !== i;
        trackIdx = i;
        step = 0;
        if (changed) {
            loadCurrentAudioSrc();
        }
        if (autoPlay === true) {
            play();
        } else if (playing) {
            play();
        } else {
            emitChange();
        }
        return TRACKS[trackIdx];
    }

    function next(dir = 1) {
        return select((trackIdx + dir + TRACKS.length) % TRACKS.length);
    }

    function setVolume(v) {
        volume = Math.max(0, Math.min(1, v));
        if (audioEl) audioEl.volume = volume;
        if (master) master.gain.value = volume;
    }

    return {
        TRACKS,
        SCENES,
        select,
        play,
        pause,
        toggle,
        next,
        setVolume,
        get playing() { return playing; },
        get current() { return TRACKS[trackIdx]; },
        get index() { return trackIdx; },
    };
})();

window.PTJukebox = PTJukebox;
