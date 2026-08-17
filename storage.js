async function savePDF(){

    const { jsPDF } = window.jspdf;

    const pdf = new jsPDF("p","mm","a4");

    const target = document.getElementById("resultScreen");

    const canvas = await html2canvas(target,{

        scale:2

    });

    const img = canvas.toDataURL("image/png");

    const width = 190;

    const height = canvas.height * width / canvas.width;

    pdf.addImage(

        img,

        "PNG",

        10,

        10,

        width,

        height

    );

    pdf.save("MindCheck_Report.pdf");

}