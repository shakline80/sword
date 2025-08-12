
    // Its for Description Tabs 
    document.addEventListener("DOMContentLoaded", function () {
      var tabLinks = document.querySelectorAll(".tab-a");
      var tabs = document.querySelectorAll(".tab");
      
      tabLinks.forEach(function (tabLink) {
        tabLink.addEventListener("click", function (event) {
          event.preventDefault(); // Prevent the default behavior of the anchor tag
          
          // Remove the "tab-active" class from all tab content elements
          tabs.forEach(function (tab) {
            tab.classList.remove("tab-active");
          });
          
          // Add the "tab-active" class to the corresponding tab content element based on the "data-id" attribute
          var dataId = this.getAttribute("data-id");
          var tabContent = document.querySelector(".tab[data-id='" + dataId + "']");
          if (tabContent) {
            tabContent.classList.add("tab-active");
          }

          // Remove the "active-a" class from all tab links
          tabLinks.forEach(function (link) {
            link.classList.remove("active-a");
          });

          // Add the "active-a" class to the clicked tab link
          this.classList.add("active-a");
        });
      });
    });
    // Its for Description Tabs 



     // Get all cart-count containers
     const cartCountContainers = document.querySelectorAll('.cart-count');

     // Add event listeners to each container
     cartCountContainers.forEach(container => {
         const incrementBtn = container.querySelector('.incrementBtn');
         const decrementBtn = container.querySelector('.decrementBtn');
         const quantityInput = container.querySelector('.quantityInput');

         // Add a click event listener to the increment button
         incrementBtn.addEventListener('click', () => {
             // Increment the value in the input field by 1
             quantityInput.value = parseInt(quantityInput.value) + 1;
         });

         // Add a click event listener to the decrement button
         decrementBtn.addEventListener('click', () => {
             // Ensure the value doesn't go below 1
             if (parseInt(quantityInput.value) > 1) {
                 // Decrement the value in the input field by 1
                 quantityInput.value = parseInt(quantityInput.value) - 1;
             }
         });
     });


     document.addEventListener("DOMContentLoaded", function () {
      var cartButton = document.querySelector(".cartBtn button");
      var cartSidebar = document.querySelector(".cartSidebar");
      var cartCloseButton = document.querySelector(".cart_close");
    
      if (cartButton && cartSidebar && cartCloseButton) {
        cartButton.addEventListener("click", function () {
          cartSidebar.classList.toggle("active");
        });
    
        cartCloseButton.addEventListener("click", function () {
          cartSidebar.classList.remove("active");
        });
      }
    });
    

  // Get the elements by their class names
  const cartWrapper = document.querySelector(".cart_wrapper button");
  const cartSidebar = document.querySelector(".cartSidebar");
  const cartClose = document.querySelector(".cart_close");

  // Add a click event listener to the cartWrapper to add the "active" class
  cartWrapper.addEventListener("click", function () {
    cartSidebar.classList.add("active");
  });

  // Add a click event listener to the cartClose to remove the "active" class
  cartClose.addEventListener("click", function () {
    cartSidebar.classList.remove("active");
  });







// quick link active
const mySidebar = document.querySelector(".sidebar");
const navLinks = document.querySelectorAll(".link");
navLinks.forEach((link) => {
  if (link.href === window.location.href) {
    link.classList.add("active-quicklink");
  }
  console.log(link.href === window.location.href);
});

// sidebar showing
const sidebar = document.querySelector(".sidebar");
const hamburgerButton = document.querySelector(".hamburger");
const closeButton = document.querySelector(".close");

const showSidebar = () => {
  sidebar.classList.add("showSidebar");
  if (window.innerWidth < 991) {
    hamburgerButton.style.display = "none";
    closeButton.style.display = "flex";
  }
};
const hideSidebar = () => {
  sidebar.classList.remove("showSidebar");
  hamburgerButton.style.display = "flex";
  closeButton.style.display = "none";
};
hamburgerButton.addEventListener("click", showSidebar);

closeButton.addEventListener("click", hideSidebar);

// progress bar
const progress = document.querySelector(".progress-done");
progress.style.width = progress.getAttribute("data-done") + "%";
progress.style.opacity = 1;

// connect wallet modal

// modal close open function
const modal = document.querySelector(".modal");
const overlay = document.querySelector(".overlay");

const showAndCloseModal = (myModal) => {
  myModal.style.display = "block";
  overlay.style.display = "block";
};

const connectWallet = document.querySelector("#connectWallet");
const connectWalletModal = document.querySelector("#connectWalletModal");
const modalClose = document.querySelector("#closeModal");
const metamaskConnect = document.querySelector("#metamaskConnect");
const walletConnect = document.querySelector("#walletConnect");
const buyingMethod = document.querySelector(".buyingMethod");

const closeConnectWalletModal = () => {
  modal.style.display = "none";
  overlay.style.display = "none";
};
modalClose.addEventListener("click", closeConnectWalletModal);
// show buying button
const showBuyingButton = () => {
  showAndCloseModal(connectWalletModal);
  buyingMethod.style.display = "grid";
  connectWallet.style.display = "none";
  modal.style.display = "none";

  overlay.style.display = "none";
};
connectWallet.addEventListener("click", () => {
  showAndCloseModal(connectWalletModal);
});
metamaskConnect.addEventListener("click", showBuyingButton);
walletConnect.addEventListener("click", showBuyingButton);

//buywithbutton

const buyWithUsdtButton = document.querySelector("#buyWithUsdt");
const buyWithUsdcButton = document.querySelector("#buyWithUsdc");
const buyWithDaiButton = document.querySelector("#buyWithDai");

// buy with eth
const buyWithEthButton = document.querySelector("#buyWithEth");
const buyWithEthModal = document.querySelector("#buyWithEthModal");
const ethValue = document.querySelector("#ethValue");
const ethApproveButton = document.querySelector("#ethApproveButton");
const buyWithEthModalClose = document.querySelector("#buyWithEthModalClose");
const purchaseWithEthModal = document.querySelector("#purchaseWithEthModal");
const purchaseWithEthModalClose = document.querySelector(
  "#purchaseWithEthModalClose"
);

buyWithEthButton.addEventListener("click", () => {
  showAndCloseModal(buyWithEthModal);
});
buyWithUsdtButton.addEventListener("click", () => {
  showAndCloseModal(buyWithEthModal);
});
buyWithUsdcButton.addEventListener("click", () => {
  showAndCloseModal(buyWithEthModal);
});
buyWithDaiButton.addEventListener("click", () => {
  showAndCloseModal(buyWithEthModal);
});

buyWithEthModalClose.addEventListener("click", () => {
  buyWithEthModal.style.display = "none";
  overlay.style.display = "none";
});
ethApproveButton.addEventListener("click", () => {
  buyWithEthModal.style.display = "none";

  purchaseWithEthModal.style.display = "block";
});
purchaseWithEthModalClose.addEventListener("click", () => {
  purchaseWithEthModal.style.display = "none";
  overlay.style.display = "none";
});





