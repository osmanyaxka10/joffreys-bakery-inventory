// Adds a separate read-only management control center to the existing sidebar.
const nav=document.querySelector('#nav');
if(nav){
  const add=()=>{
    if(!document.querySelector('[data-management-link]')){
      const b=document.createElement('button');b.type='button';b.dataset.managementLink='1';b.innerHTML='<span class="ico">▤</span><span>Inventory Control</span>';
      b.addEventListener('click',()=>{location.href='./inventory-management.html';});
      nav.appendChild(b);
    }
  };
  new MutationObserver(add).observe(nav,{childList:true});
  add();
}
