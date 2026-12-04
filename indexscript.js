const currentUser = tg.initDataUnsafe?.user;

function writeId() 
    {
      useridText.textContent = "Userid: " + currentUser?.id;
    }
    
tokitty.addEventListener("click", () => 
    {
      changePage(puppypage)
    });
topuppy.addEventListener("click", () => 
    {
      changePage(kittypage)
    });

writeId();