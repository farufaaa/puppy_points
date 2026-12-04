const currentUser = tg.initDataUnsafe?.user;

function writeId() 
    {
      useridText.textContent = "Userid: " + currentUser?.id;
    }

tokitty.addEventListener("click", () => 
    {
      changePage(kittypage)
    });
topuppy.addEventListener("click", () => 
    {
      changePage(puppypage)
    });

    writeId();