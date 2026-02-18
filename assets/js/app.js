const cl = console.log;


const stdContainer = document.getElementById('stdContainer')
const addtodobtn = document.getElementById('addtodobtn')
const updatetodobtn = document.getElementById('updatetodobtn')
const StdForm = document.getElementById('StdForm')
const fnamecontrol = document.getElementById('fname')
const lnamecontrol = document.getElementById('lname')
const emailcontrol = document.getElementById('email')
const contactcontrol = document.getElementById('contact')

function snackbar(msg,iconvalue){
    Swal.fire({
        title : msg,
        timer : 3000,
        icon :iconvalue
    })
}

let studentarr 
if(localStorage.getItem('studentarr')){
    studentarr = JSON.parse(localStorage.getItem('studentarr'))
}else{
    studentarr = []
}

//read

function createLists(arr){
    result = ''
    arr.forEach((ele,i)=>{
        result +=`
                                    <tr id="${ele.stdId}">
                                        <td>${i + 1}</td>
                                        <td>${ele.fname} ${ele.lname}</td>
                                        <td>${ele.email}</td>
                                        <td>${ele.contact}</td>
                                        <td class="text-center">
                                      <i onclick="onEdit(this)"
                                      class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        </td>
                                        <td class="text-center">
                                            <i onclick="onRemove(this)"
                                             class="fa-solid fa-trash fa-2x text-danger" role="button"></i>

                                        </td>
                                    </tr>
        `
    })
    stdContainer.innerHTML = result;
}
createLists(studentarr)

//carate unid
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

function onaddstudent(eve){
    eve.preventDefault();
    let stdobj = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdId : uuid()
    }
    StdForm.reset()
    studentarr.push(stdobj)
    localStorage.setItem('studentarr',JSON.stringify(studentarr))

    let tr = document.createElement('tr')
    tr.id =stdobj.stdId
    tr.innerHTML = `
                                        <td>${studentarr.length}</td>
                                        <td>${stdobj.fname} ${stdobj.lname}</td>
                                        <td>${stdobj.email}</td>
                                        <td>${stdobj.contact}</td>
                                        <td class="text-center">
                                      <i onclick="onEdit(this)"
                                      class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        </td>
                                        <td class="text-center">
                                            <i onclick="onRemove(this)"
                                            class="fa-solid fa-trash fa-2x text-danger" role="button"></i>

                                        </td>
    `
    stdContainer.append(tr)
    snackbar(`New Item ${stdobj.fname} ${stdobj.lname} is added successfully!!!`)


}


function onRemove(ele){
    let REMOVE_ID = ele.closest('tr').id
    let getconfirm = confirm(`Are You Sure You Want To Remove Student With Id ${REMOVE_ID}`)

    if(getconfirm){
        let getindex = studentarr.findIndex(s=> s.stdId === REMOVE_ID)
        studentarr.splice(getindex,1)
        ele.closest('tr').remove()
    }
    localStorage.setItem('studentarr',JSON.stringify(studentarr))
    allTds = [...document.querySelectorAll('#stdContainer tr td:first-child')]
    allTds.forEach((td,i)=>{
        td.innerHTML = i + 1

    })

    snackbar(`The Student Id is ${REMOVE_ID} is Remove Successfully!!!`)

}
let EDIT_ID;
function onEdit(ele){
    EDIT_ID = ele.closest('tr').id
    localStorage.setItem('EDIT_ID',EDIT_ID)
    let EDIT_OBJ = studentarr.find((t)=>{
       return t.stdId === EDIT_ID
    })
    fnamecontrol.value = EDIT_OBJ.fname;
    lnamecontrol.value = EDIT_OBJ.lname;
    emailcontrol.value = EDIT_OBJ.email;
    contactcontrol.value = EDIT_OBJ.contact;
    addtodobtn.classList.add('d-none')
    updatetodobtn.classList.remove('d-none')

}

function onupdatestd(ele){
    let UPDATED_ID = localStorage.getItem('EDIT_ID')
    localStorage.removeItem('EDIT_ID')

    let UPDATED_OBJ ={
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdId : UPDATED_ID
    }
    StdForm.reset()
    let getindex = studentarr.findIndex((t)=>{
       return t.stdId === EDIT_ID
    })
    studentarr[getindex] = UPDATED_OBJ;
     let tr = [...document.getElementById(EDIT_ID).children]


    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = UPDATED_OBJ.email
    tr[3].innerText = UPDATED_OBJ.contact
    updatetodobtn.classList.add('d-none')
    addtodobtn.classList.remove('d-none')

    localStorage.setItem('studentarr',JSON.stringify(studentarr))

    snackbar(`the student is Id ${UPDATED_ID} is Update Successfully!!!`)
}


updatetodobtn.addEventListener('click',onupdatestd)
StdForm.addEventListener('submit',onaddstudent)