const demoFields = [
    {
        "type": "text",
        "name": "full_name",
        "mandatory": true,
        "label": "help-body-fullname"
    },
    {
        "type": "text",
        "name": "phone_number",
        "mandatory": true,
        "label": "help-phone"
    },
    {
        "type": "radio",
        "name": "issueType",
        "mandatory": true,
        "options": [
            { "label": "help-body-issue1", "value": "sms not received" },
            { "label": "help-body-issue2", "value": "lost FIN" },
            { "label": "help-body-issue3", "value": "No id on mini" }
        ],
        "label": "help-body-issue-text"
    },
    {
        "type": "text",
        "name": "registration_id",
        "label": "help-rid",
        "parent": "sms not received"
    },
    {
        "type": "text",
        "name": "registration_location",
        "label": "help-center",
        "parent": "sms not received"
    },
    // {
    //     "type": "text",
    //     "name": "registration_id",
    //     "label": "help-rid",
    //     "parent": "sms not received"
    // },
    // {
    //     "type": "text",
    //     "name": "registration_location",
    //     "label": "help-phone",
    //     "parent": "sms not received"
    // },
    // {
    //     "type": "text",
    //     "name": "registration_id",
    //     "label": "help-rid",
    //     "parent": "sms not received"
    // },
    // {
    //     "type": "text",
    //     "name": "registration_location",
    //     "label": "help-phone",
    //     "parent": "sms not received"
    // },
    {
        "type": "text",
        "name": "registration_id",
        "label": "help-rid",
        "parent": "lost FIN"
    },
    {
        "type": "text",
        "name": "uin",
        "label": "help-uin",
        "mandatory": true,
        "parent": "No id on mini"
    },

]
export default demoFields;