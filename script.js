// Add your own wallpaper files to the "wallpapers" folder.
// Edit each filename below to match the image file you upload.
const items = [
 {title:"Toyota Supra MK4",file:"supra-mk4.jpg"},
 {title:"Nissan GT-R R35",file:"gtr-r35.jpg"},
 {title:"Nissan GT-R Nismo",file:"gtr-nismo.jpg"},
 {title:"Dodge Challenger SRT",file:"dodge-srt.jpg"},
 {title:"Dodge Demon 170",file:"demon-170.jpg"},
 {title:"BMW M4 Competition",file:"bmw-m4.jpg"}
];
const gallery=document.getElementById("wallpapers");
items.forEach(item=>{
 const src="wallpapers/"+item.file;
 const card=document.createElement("article"); card.className="card";
 const img=document.createElement("img"); img.src=src; img.alt=item.title; img.loading="lazy";
 img.onerror=()=>card.remove();
 const info=document.createElement("div"); info.className="info";
 const title=document.createElement("h3"); title.textContent=item.title;
 const link=document.createElement("a"); link.className="download"; link.href=src; link.download=item.file; link.textContent="Download";
 info.append(title,link); card.append(img,info); gallery.append(card);
});
document.getElementById("year").textContent=new Date().getFullYear();
