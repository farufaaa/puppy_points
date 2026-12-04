const currentUser = tg.initDataUnsafe?.user;

function writeId() 
    {
      useridText.textContent = "Userid: " + currentUser?.id;
    }

function checkId()
    {
      if (currentUser?.id === 8210774729) 
        changePage(puppypage)
      else if (currentUser?.id === 1246279209)
        changePage(kittypage)
    }

tokitty.addEventListener("click", () => 
    {
      changePage(puppypage)
    });
topuppy.addEventListener("click", () => 
    {
      changePage(kittypage)
    });

    checkId();
    writeId();