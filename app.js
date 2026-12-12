let points = 100;
const pointEl = document.getElementById('points');
const toast = document.getElementById('toast');
function showToast(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2400)}
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>showToast('ডেমো কার্টে যোগ হয়েছে। বাস্তব অর্ডার চালু নেই।')));
document.querySelectorAll('.redeem').forEach(btn=>btn.addEventListener('click',()=>{
  const cost=Number(btn.dataset.cost), item=btn.dataset.item;
  if(points<cost){showToast('এই উপহারের জন্য আরও পয়েন্ট প্রয়োজন।');return;}
  points-=cost;pointEl.textContent=String(points).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
  showToast(item+' রিডিমের ডেমো সফল!'); 
}));
document.getElementById('joinBtn').addEventListener('click',()=>{
  document.getElementById('joinStatus').textContent='ডেমোতে তোমার ফ্রি অংশগ্রহণ দেখানো হয়েছে। বাস্তব গিভঅ্যাওয়ে নয়।';
  showToast('ফ্রি অংশগ্রহণ ডেমো সম্পন্ন।');
});
document.getElementById('profileBtn').addEventListener('click',()=>document.getElementById('accountDialog').showModal());
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
