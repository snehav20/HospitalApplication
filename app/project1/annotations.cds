using MyService as service from '../../srv/service';
annotate service.Patient with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'Patientid',
                Value : Patientid,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Patientname',
                Value : Patientname,
            },
            {
                $Type : 'UI.DataField',
                Label : 'Patientno',
                Value : Patientno,
            },
            {
                $Type : 'UI.DataField',
                Value : PaymentStatus,
                Label : 'PaymentStatus',
                Criticality : Criticality,
                CriticalityRepresentation : #WithIcon,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Appointment',
            ID : 'Appointment',
            Target : 'PatienttoAppointmet/@UI.LineItem#Appointment',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Value : Patientid,
            Label : 'Patientid',
        },
        {
            $Type : 'UI.DataField',
            Label : 'Patientname',
            Value : Patientname,
        },
        {
            $Type : 'UI.DataField',
            Label : 'Patientno',
            Value : Patientno,
        },
    ],
    UI.SelectionPresentationVariant #table1 : {
        $Type : 'UI.SelectionPresentationVariantType',
        PresentationVariant : {
            $Type : 'UI.PresentationVariantType',
            Visualizations : [
                '@UI.LineItem',
            ],
        },
        SelectionVariant : {
            $Type : 'UI.SelectionVariantType',
            SelectOptions : [
            ],
        },
    },
    UI.HeaderInfo : {
        TypeName : '',
        TypeNamePlural : '',
    },
);

annotate service.Appointment with @(
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'Appointment',
            ID : 'Appointment',
            Target : '@UI.FieldGroup#Appointment',
        },
    ],
    UI.FieldGroup #Appointment : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : Appointmentid,
                Label : 'Appointmentid',
            },
            {
                $Type : 'UI.DataField',
                Value : Doctorid,
                Label : 'Doctorid',
            },
            {
                $Type : 'UI.DataField',
                Value : Patientid,
                Label : 'Patientid',
            },
            {
                $Type : 'UI.DataField',
                Value : Visitedtimes,
                Label : 'Visitedtimes',
            },
            {
                $Type : 'UI.DataField',
                Value : Totalfees,
                Label : 'Totalfees',
            },
        ],
    },
    UI.LineItem #Appointment : [
        {
            $Type : 'UI.DataField',
            Value : Appointmentid,
            Label : 'Appointmentid',
        },
        {
            $Type : 'UI.DataField',
            Value : Doctorid,
            Label : 'Doctorid',
        },
        {
            $Type : 'UI.DataField',
            Value : Patientid,
            Label : 'Patientid',
        },
        {
            $Type : 'UI.DataField',
            Value : Totalfees,
            Label : 'Totalfees',
        },
        {
            $Type : 'UI.DataField',
            Value : Visitedtimes,
            Label : 'Visitedtimes',
        },
    ],
);

