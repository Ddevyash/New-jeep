let toggle = document.querySelector('.ham');
    toggle.addEventListener('click', function(){
        document.querySelector('.mobile-menu').style.display='grid';
        document.querySelector('.cancel').style.display='block';
        this.style.display='block';
    }
)

let close = document.querySelector('.cancel');
    close.addEventListener('click', function(){
        document.querySelector('.ham').style.display='block';
        document.querySelector('.mobile-menu').style.display='none';
        this.style.display='none';
    })