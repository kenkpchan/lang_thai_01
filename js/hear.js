(function (root) {
  let current = null;

  function stop() {
    if (current) {
      try { current.pause(); } catch (e) {}
      current = null;
    }
    if (root.speechSynthesis) {
      try { root.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function playUrl(url) {
    return new Promise(function (resolve) {
      const audio = new Audio(url);
      current = audio;
      let done = false;
      function finish(ok) {
        if (done) return;
        done = true;
        resolve(ok);
      }
      audio.onended = function () { finish(true); };
      audio.onerror = function () { finish(false); };
      const play = audio.play();
      if (play && play.catch) play.catch(function () { finish(false); });
    });
  }

  function thaiVoice() {
    if (!root.speechSynthesis) return null;
    const list = root.speechSynthesis.getVoices() || [];
    return list.find(function (voice) {
      return String(voice.lang || "").toLowerCase().replace(/_/g, "-").indexOf("th") === 0;
    }) || null;
  }

  function speakVoice(text) {
    return new Promise(function (resolve) {
      const voice = thaiVoice();
      if (!root.speechSynthesis || !voice) {
        resolve(false);
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.voice = voice;
      u.lang = voice.lang || "th-TH";
      u.rate = 0.86;
      let done = false;
      function finish(ok) {
        if (done) return;
        done = true;
        resolve(ok);
      }
      u.onend = function () { finish(true); };
      u.onerror = function () { finish(false); };
      root.speechSynthesis.speak(u);
      setTimeout(function () { finish(false); }, 5000);
    });
  }

  async function speak(text) {
    if (!text) return false;
    stop();
    const local = root.THAI_HEAR && root.THAI_HEAR[text];
    if (local && await playUrl(local)) return true;
    if (await speakVoice(text)) return true;
    const remote = "https://translate.google.com/translate_tts?ie=UTF-8&tl=th&client=tw-ob&q=" + encodeURIComponent(text);
    return playUrl(remote);
  }

  root.ThaiHear = { speak: speak, stop: stop };
})(typeof globalThis !== "undefined" ? globalThis : this);
