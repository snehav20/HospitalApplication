using db from '../db/schema';

service MyService {

    entity Doctor as projection on db.Doctor;

    @odata.draft.enabled @odata.draft.bypass
    entity Patient as projection on db.Patient;

    entity Appointment as projection on db.Appointment;

    // Functions / Actions
    function totalBackend(Patientid:Integer)returns Integer;
    function customSave(Patientname: String, Patientno: String) returns String;
    function customDraft(Patientname: String, Patientno: String) returns String;

}
