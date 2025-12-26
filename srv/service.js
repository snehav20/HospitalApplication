const cds = require('@sap/cds');
const { uuid } = cds.utils;

module.exports = cds.service.impl(function () {
  

//   const generateId = () => "PEOL" + Math.floor(1000 + Math.random() * 9000);

//   // --- CUSTOM SAVE (active patient) ---
//   this.on('customSave', async req => {
//     debugger

//     const { Patientname, Patientno } = req.data;
//     const newId = generateId();

//     await INSERT.into('Patient').entries({
//       Patientid: newId,
//       Patientname: Patientname,
//       Patientno: Patientno
//     });

//     return { value: "saved" };
//   });


//   // --- CUSTOM DRAFT (goes into draft tables) ---
//   this.on("customDraft", async (req) => {
//     debugger

//     const { Patientname,Patientno } = req.data;

//     const draftId = generateId();
//     const draftUUID = uuid();

//     // Insert into CAP Standard Draft Administration Table
//     await INSERT.into("DRAFT_DRAFTADMINISTRATIVEDATA").entries({
//       DraftUUID: draftUUID,
//       DraftIsCreatedByMe: true,
//       DraftIsProcessedByMe: true
//     });

//     // Insert into the draft shadow table for Patient
//     await INSERT.into("MYSERVICE_PATIENT_DRAFTS").entries({
//       Patientid: draftId,
//       Patientname: Patientname,
//       Patientno: Patientno,
//       DraftAdministrativeData_DraftUUID: draftUUID
//     });

//     return {
//       value: "Draft Saved Successfully",
//       draftId,
//       adminUUID: draftUUID
//     };
//   });

// });


  this.on('totalBackend', async function (req) {
    debugger
    console.log("req", req)
    var pid = req.data.Patientid;
    console.log("Patientid", pid);
    let appoint = await SELECT('Appointment').where({ Patientid: pid });
    console.log('appoint', appoint)

    var sum = 0;
    for (let a of appoint) {
      var num = a.Totalfees;
      sum += num;
    }
    return { Totalfees: sum }
  });

  // // this.before('CREATE', 'Patient', req => {
  // //   debugger;

  // //   if (!req.data.Patientname) {
  // //       req.error(400, "Name is required");
  // //   }


  // // this.on('CREATE', 'Patient', (req, next) => {
  // //   debugger;
  // //   return next()

  // // // } )
  // //    this.after('CREATE', 'Patient' , (req)=>{
  // //     debugger;
  // // } )


  //  this.before("CREATE", "Patient.drafts", async (req) => {
  //   debugger;

  //   const random4 = Math.floor(1000 + Math.random() * 9000);
  //   req.data.Patientid = `PEOL${random4}`;
  // })

  // this.before('CREATE', 'Patient', (req) => {
  //   debugger
  //   if (req.data.Patientname.length !== 5)
  //     req.error(400, "Name must contain only 5 Charaters");

  
  //   if (req.data.Patientno.length !== 10) {
  //     req.error(400, "Number must contain exactly 10 digits");
  //   }
  // this.on('CREATE', 'Patient', (req, next) => {
  //  debugger;
  //   return next()

  //  } )
  //    this.after('CREATE', 'Patient' , (data,req)=>{
  //     debugger;
  // } )


  // // this.before('UPDATE', 'Patient', (req) => {
  // //   debugger
  // //   if (req.data.Patientname.length !== 5)
  // //     req.error(400, "Name must contain only 5 Charaters");

  
  // //   if (req.data.Patientno.length !== 10) {
  // //     req.error(400, "Number must contain exactly 10 digits");
  // //   }

  // //   this.on('UPDATE', 'Patient', (req, next) => {
  // //   debugger;
  // //   return next()
  // //   })

  // //   this.after('UPDATE', 'Patient' , (req)=>{
  // //     debugger;
  // //   } )


  // this.before('DELETE', 'Patient', (req) => {
  //   debugger
  //   if (req.data.Patientname.length !== 5)
  //     req.error(400, "Name must contain only 5 Charaters");

  
  //   if (req.data.Patientno.length !== 10) {
  //     req.error(400, "Number must contain exactly 10 digits");
  //   }

  //   this.on('DELETE', 'Patient', (req, next) => {
  //   debugger;
  //   return next()
  //   })

  //   this.after('DELETE', 'Patient' , (req)=>{
  //     debugger;
  //   } )

});



