namespace db;

entity Doctor{
    key Doctorid:Integer;
    Doctorname:String;
    Doctorspecialist:String;
    Doctorno:String;
    DoctortoAppointment:Composition of many Appointment on DoctortoAppointment.AppointmenttoDoctor=$self;
}
  
entity Patient{
    key Patientid: String  @readonly;
    Patientname:String;
    Patientno:String;
    PaymentStatus:String;
    Criticality:Integer;
    PatienttoAppointmet:Composition of many Appointment on PatienttoAppointmet.AppointmenttoPatient=$self;
}  

entity Appointment{
    key Appointmentid:Integer;
    key Patientid:String;
    key Doctorid:Integer;
    Visitedtimes:Integer;
    Totalfees:Integer;
    AppointmenttoDoctor:Association to one Doctor on AppointmenttoDoctor.Doctorid=Doctorid;
    AppointmenttoPatient:Association  to one Patient on AppointmenttoPatient.Patientid=Patientid;
}    


