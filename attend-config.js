const ATT_URL = 'ضع_رابط_Apps_Script_مال_الحضور';

async function att(data) {
  for (let t = 0; ; t++) {
    try {
      const r = await fetch(ATT_URL, {method:'POST',
        headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(data)});
      return await r.json();
    } catch (e) {
      if (t === 2) return {error:'ماكو اتصال، حاول مرة ثانية'};
      await new Promise(s => setTimeout(s, 2000));
    }
  }
}
