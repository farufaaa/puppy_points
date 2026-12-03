    
    const SUPABASE_URL = "https://nutgtazelvhqkanapyyw.supabase.co"
    const SUPABASE_KEY = "sb_publishable_okWTv0akZ5Gv1lsc-0wAPw_2d6Oe7Z3";

    const BOT_TOKEN = window.CONFIG?.BOT_TOKEN;

    const tg = window.Telegram?.WebApp;

    const kittypage = "kittypoints.html"
    const puppypage = "puppypoints.html"

    if (tg) {
      tg.ready();
      tg.expand();
    }

    const canUseCloud = tg && tg.CloudStorage && tg.isVersionAtLeast("6.9");

    function render(currentElement) 
    {
      currentElement.textContent = count;
    }


    async function sendMessage(val)
    {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
      chat_id: tg.initDataUnsafe.user.id,
      text: `New score: ${val}!`
  })
});
    }

    function changePage(val) 
    {
      window.location.href = val;
    }
    
    async function saveCount(val, targetValue) 
    {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/puppypoints?${targetValue}=not.is.null`, 
      {
        method: "PATCH",
        headers: 
        {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        Prefer: "return=representation"
        },
        body: JSON.stringify(
          {
          [targetValue]: val
          })
        });

      const data = await res.json();
    }

    async function loadCount(targetValue, currentElement) 
    {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/puppypoints?select=${targetValue}&limit=1`, 
      {
        headers: 
        {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
      );
      
      const data = await res.json();
      console.log(data);
      if (data.length > 0) 
      {
        count = data[0][targetValue];
        render(currentElement);
      }
}

function buttonClicked(targetValue, currentElement)
    {
      saveCount(count, targetValue);
      render(currentElement);
      //sendMessage(count)
      if (tg?.HapticFeedback) 
      {
        tg.HapticFeedback.impactOccurred("light");
      }
      
    }