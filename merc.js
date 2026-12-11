window.setTimeout(
    function(){
        //remove the gradient overlay from the first paragrap
        let gradientOverlay = document.getElementsByClassName('gradient-mask-b-0');
        if(gradientOverlay.length > 0){
            gradientOverlay[0].classList.remove("gradient-mask-b-0");
        }

        //remove the add blocker/subscribe now overlay
        let paywallInner = document.getElementById('paywall');
        if(paywallInner != null){
            paywallInner.parentElement.remove();
        }

        //show all hidden divs
        let hiddenDivs = document.getElementsByClassName('hidden');
        while(hiddenDivs.length > 0){
            hiddenDivs[0].classList.remove("hidden");
        }
        
        window.setTimeout(function(){
            //remove the overlay that blocks page clicks
            let overlayWindow = document.getElementsByClassName('fixed size-full transition-all');
            if(overlayWindow.length > 0){
                overlayWindow[0].remove();
            }
        });
    },
    1500
);
