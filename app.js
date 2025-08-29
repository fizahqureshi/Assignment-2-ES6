 const mobileData = {
      samsung: {
        models: ["Galaxy S23", "Galaxy A54", "Galaxy Z Flip 5"],
        img: "images/samsung img.png"
      },
      apple: {
        models: ["iPhone 14", "iPhone 14 Pro", "iPhone SE"],
        img: "images/apple img.png"
      },
      realme: {
        models: ["realme 13+ dual 5g", "realme c75", "realme note 60"],
        img: "images/realme img.png"
      },
       vivo: {
        models: ["vivo y19s", "v50", "x200"],
        img: "images/vivo img.png"
      },
       google: {
        models: ["pixel 5", "pixel 8a", "pixel 5a"],
        img: "images/google img.jpeg"
      },
       redme: {
        models: ["redme 13c", "redme a3", "note 13"],
        img: "images/redme img.png"
      },
      motorola: {
        models: ["moto g35", "moto g15", "edge 50"],
        img: "images/moto img.png"
      }
    };
    const populateModels = () => {
      const brand = document.getElementById("brandSelect").value;
      const modelSelect = document.getElementById("modelSelect");
      modelSelect.innerHTML = `<option value="">Select Model</option>`;
      modelSelect.disabled = !brand;

      if (brand && mobileData[brand]) {
        mobileData[brand].models.forEach(model => {
          modelSelect.innerHTML += `<option value="${model}">${model}</option>`;
        });
      }
    };
    
    const showSelection = () => {
      const brand = document.getElementById("brandSelect").value;
      const model = document.getElementById("modelSelect").value;
      const result = document.getElementById("result");
      const mobileCard = document.getElementById("mobileCard");
      const mobileImg = document.getElementById("mobileImg");
      const mobileName = document.getElementById("mobileName");

      if (brand && model) {
        result.textContent = `You selected: ${brand.toUpperCase()} - ${model}`;
        mobileCard.style.display = "flex";
        mobileImg.src = mobileData[brand].img;
        mobileName.textContent = model;
      } else {
        result.textContent = "Please select both brand and model.";
        mobileCard.style.display = "none";
      }
    };