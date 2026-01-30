let nama_depan, nama_belakang, nama_Lengkap;

document.getElementById("button_merge").onclick = function(){
         nama_depan = document.getElementById("nama depan").value;
         nama_belakang = document.getElementById("nama_belakang").value;
         nama_lengkap = nama_depan + " " + nama_belakang;

         console.log(nama_lengkap);

         document.getElementById("nama_lengkap").textContent = nama_lengkap;

};