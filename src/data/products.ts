export const categories = ['Charm', 'Gelang', 'Keychain', 'Bunga Handmade', 'Aksesori Custom', 'Kalung'];
type Photo = {name:string;alt:string;width:number;height:number};
const photo=(name:string,alt:string,width:number,height:number):Photo=>({name,alt,width,height});
// Descriptive preview names, based on supplied photos; availability is unconfirmed.
export const products = [
 {slug:'gelang',name:'Gelang buah',category:'Gelang',description:'Gelang dengan hiasan buah, bunga, dan bintang pada tali berwarna krem.',images:[photo('gelang-buah','Gelang dengan hiasan apel, stroberi, bunga, dan bintang',736,832)]},
 {slug:'keychain-apel',name:'Keychain apel',category:'Keychain',description:'Keychain dengan hiasan apel merah, bintang hijau, dan detail bunga.',images:[photo('keychain-apel','Keychain apel merah dengan bintang hijau dan pengait logam',736,1104)]},
 {slug:'keychain',name:'Keychain karakter',category:'Keychain',description:'Keychain dengan gambar karakter kelinci, hiasan bintang, dan detail biru serta kuning.',images:[photo('keychain-karakter','Keychain karakter kelinci dengan pengait bintang dan manik biru kuning',736,981)]},
 {slug:'bunga-handmade',name:'Bouquet merah & krem',category:'Bunga Handmade',description:'Rangkaian bunga handmade berwarna merah dan krem dengan daun hijau.',images:[photo('bouquet','Bouquet bunga handmade merah dan krem dalam pembungkus dengan pita',736,1308)]},
 ...['Charm','Aksesori Custom','Kalung'].map((category,i)=>({slug:['charm','aksesori-custom','kalung'][i],name:category,category,description:'Foto dan informasi kategori ini belum tersedia.',images:[] as Photo[]})),
].map(p=>({...p,details:[] as string[]}));
