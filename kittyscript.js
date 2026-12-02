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

    plus1Btn.addEventListener("click", () => 
    {
      count = count + 1;
      buttonClicked()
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