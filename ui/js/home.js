const linkedinLink="https://www.linkedin.com/in/datta-sai-c-8386b416a/";
const github="https://github.com/Dattasai-git";
const facebook="https://www.facebook.com/dattubhai.dattubhai.9";

function download_resume(){
    const link= document.createElement("a");
    link.href="/ui/Doc/resume/Dattasai_chidiga_Python.doc";
    link.download = "Dattasai_chidiga_python.doc";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link)
}
function linkedin(){
    const link = document.createElement("a");
    link.href=linkedinLink;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
function github_(){
    const link = document.createElement("a");
    link.href=github;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
function facebook_(){
    const link = document.createElement("a");
    link.href=facebook;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
