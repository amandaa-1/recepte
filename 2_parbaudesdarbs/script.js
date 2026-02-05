function paraditJoku() {
  let teksts = "";
  // Kopā būs 3 joki, tāpēc tiek ģenerēts nejaušs skaitlis no 0 līdz 2
  let nejaussJoks = Math.floor(Math.random() * 3); 
  if (nejaussJoks === 0) 
  {
    teksts = " Braunijs. Uzsilda krāsni līdz 180°C. Kamēr krāsns silst, iesviesto cepampannu. Pārklāj pannu ar cepampapīru un arī to iesmērē ar sviestu.Kausē šokolādi un sviestu ūdens peldē. Noņem no uguns, pievieno kakao pūderi un cukuru, kārtīgi samaisa.Pievieno vaniļas ekstraktu un šķīstošo kafiju, iemaisa kārtīgi ar rokas putojamo slotiņu. Nākamais solis ir olu pievienošana - turpinot maisīt, pievieno pa 1 olai. Pievieno miltus, sāli un piena šokolādes gabaliņus, iemaisa ar lāpstiņu.Lej mīklu sagatavotā pannā. Izlīdzina un cep 25 minūtes.Izņem no krāsns, pārkaisa ar sāls pārslām un ļauj atdzist.";
  } 
  else if (nejaussJoks === 1) 
  {
    teksts = "Tiramisu. Izmantojot rokas putojamo slotiņu, puto olu dzeltenumus un 50 g cukura, līdz ir gaiša un gaisīga masa.Citā bļodā ielej saldo krējumu, pievieno otrus 50 gramus cukura un saputo ar mikseri. Pievieno maskarpones sieru un turpina maisīt, līdz masa ir viendabīga.Abu bļodu gatavās masas salej kopā un kārtīgi apmaisa. Traukā, kurā gatavos tiramisu, izsijā nelielu kārtu kakao pulvera. Atsevišķā plakanā traukā sajauc espresso ar rumu. Dāmu pirkstiņus īsi iemērc espresso un ruma maisījumā — mērcēšana jāveic ātri, lai cepumi neizjuktu. Izmērcētus dāmu pirkstiņus kārto traukā cieši vienu blakus otram. Kad izveidota pirmā cepumu kārta, pārklāj to ar pusi no sagatavotās masas un izlīdzina. Atkārto mērcēšanu un kārto nākamo cepumu kārtu, virsū liek atlikušo krēmu un izlīdzina. Pa virsu pārkaisa kakao pulveri un šokolādes skaidiņas. Liek ledusskapī vismaz uz 4 stundām, lai deserts kārtīgi ievilktos. ";
  } 
  else 
  {
    teksts = "Šokolādes cepumi. Cepeškrāsni uzkarsē līdz 190 grādiem. Divas cepamās pannas izklāt ar cepampapīru.Sviestu, abus cukurus un vaniļas cukuru sakuļ bļodā, kamēr izveidojas krēmīga masa. Pievieno olu, atkal samaisa. Iesijā miltus, cepamo pulveri un sāli. Visu kārtīgi samaisa (ar roku, nevis mikseri), beigās pievieno arī šokolādes gabaliņus.Ar karoti uz pannas liek mīklas piciņas pietiekami lielā attālumā vienu no otras, jo cepumi cepšanas laikā nedaudz “izplūdīs”. Cep 8-10 minūtes, kamēr cepumu maliņas kļūst viegli zeltainas (vidū tiem joprojām jābūt mīkstiem). Atdzesē uz pannas.";
  }
  document.getElementById("joks").textContent = teksts;
}
function mainitKrasas() 
{
  document.body.classList.toggle("tumss");
}
function toggleText() { const teksts = document.getElementById("mansTeksts");
   if (teksts.style.display === "none")
     { teksts.style.display = "block";

   } else { teksts.style.display = "none"; } }