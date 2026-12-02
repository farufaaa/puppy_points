    const SUPABASE_URL = "https://nutgtazelvhqkanapyyw.supabase.co"
    const SUPABASE_KEY = "sb_publishable_okWTv0akZ5Gv1lsc-0wAPw_2d6Oe7Z3";

    const BOT_TOKEN = window.CONFIG?.BOT_TOKEN;

    const tg = window.Telegram?.WebApp;
    const gp = document.getElementById("goodpuppy")
    const bp = document.getElementById("badpuppy")
    const puppypoints = document.getElementById("puppycount");
    const plus1Btn = document.getElementById("plus1-btn");
    const plus5Btn = document.getElementById("plus5-btn");
    const plus10Btn = document.getElementById("plus10-btn");
    const minus1Btn = document.getElementById("minus1-btn");
    const minus5Btn = document.getElementById("minus5-btn");
    const minus10Btn = document.getElementById("minus10-btn");
    const kittypage = "kittypoints.html"
    const puppypage = "puppypoints.html"

    let count = 0;

    if (tg) {
      tg.ready();
      tg.expand();
      changePage(kittypage) 
    }

    const canUseCloud = tg && tg.CloudStorage && tg.isVersionAtLeast("6.9");

    function render() 
    {
      puppypoints.textContent = count;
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

    function autoRefresh() 
      {
          loadCount()
          render();
      }
      setInterval('autoRefresh()', 10000);
    
    async function saveCount(val) 
    {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/puppypoints?puppypoints=not.is.null`, 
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
          puppypoints: val
          })
        });

      const data = await res.json();
    }

    async function loadCount() 
    {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/puppypoints?select=puppypoints&limit=1`, 
      {
        headers: 
        {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
      );
      
      const data = await res.json();
      if (data.length > 0) 
      {
        count = data[0].puppypoints;
        console.log(data[0])
        render();
      }
}

    function buttonClicked()
    {
      render();
      saveCount(count);
      //sendMessage(count)
      if (tg?.HapticFeedback) 
      {
        tg.HapticFeedback.impactOccurred("light");
      }
      
    }

    //all the buttons actions
    plus1Btn.addEventListener("click", () => 
    {
      count = count + 1;
      buttonClicked()
      console.log("clicked!");
      gp.classList.remove("animate");
      void gp.offsetWidth;
      gp.classList.add("animate");

      //const new_gp_img = document.createElement("new_gp_img")
      //new_gp_img.src = "https://github.com/farufaaa/puppy_points/blob/main/img/+1GP.webp?raw=true";
      //new_gp_img.className =".img-row"
      //new_gp_img.style.left = `${e.clientX}px`;
      //new_gp_img.style.top = `${e.clientY}px`;
      //document.body.appendChild(new_gp_img);
      //gp.classList.remove("animate");
      //void gp.offsetWidth;
      //gp.classList.add("animate");
      //new_gp_img.addEventListener("animationend", () => new_gp_img.remove());
    });

    plus5Btn.addEventListener("click", () => 
    {
      count = count + 5;
      buttonClicked()
    });

    plus10Btn.addEventListener("click", () => 
    {
      count = count + 10;
      buttonClicked()
    });

    minus1Btn.addEventListener("click", () => 
    {
      count = count - 1;
      buttonClicked()
    });

    minus5Btn.addEventListener("click", () => 
    {
      count = count - 5;
      buttonClicked()
    });

    minus10Btn.addEventListener("click", () => 
    {
      count = count - 10;
      buttonClicked()
    });

    //shows result
    loadCount();
    render()