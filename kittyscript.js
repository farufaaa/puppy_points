    const gp = document.getElementById("goodpuppy")
    const bp = document.getElementById("badpuppy")
    const kittypoints = document.getElementById("kittycount");
    const plus1Btn = document.getElementById("plus1-btn");
    const plus5Btn = document.getElementById("plus5-btn");
    const plus10Btn = document.getElementById("plus10-btn");
    const minus1Btn = document.getElementById("minus1-btn");
    const minus5Btn = document.getElementById("minus5-btn");
    const minus10Btn = document.getElementById("minus10-btn");

    let count = 0;

     function autoRefresh() 
      {
          loadCount("kittypoints", kittypoints)
          //render();
      }
      setInterval('autoRefresh()', 10000);

    plus1Btn.addEventListener("click", () => 
    {
      count = count + 1;
      buttonClicked("kittypoints", kittypoints)
    });

    plus5Btn.addEventListener("click", () => 
    {
      count = count + 5;
      buttonClicked("kittypoints", kittypoints)
    });

    plus10Btn.addEventListener("click", () => 
    {
      count = count + 10;
      buttonClicked("kittypoints", kittypoints)
    });

    minus1Btn.addEventListener("click", () => 
    {
      count = count - 1;
      buttonClicked("kittypoints", kittypoints)
    });

    minus5Btn.addEventListener("click", () => 
    {
      count = count - 5;
      buttonClicked("kittypoints", kittypoints)
    });

    minus10Btn.addEventListener("click", () => 
    {
      count = count - 10;
      buttonClicked("kittypoints", kittypoints)
    });

    //shows result
    loadCount("kittypoints", kittypoints);
    render(kittypoints);