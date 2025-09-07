const COL_NAME = {
    id: "id",
    location_no: "location_no",
    location_name: "location_name",
    item_no: "item_no",
    item_name: "item_name",
    open_hour: "open_hour",
    open_min: "open_min",
    close_hour: "close_hour",
    close_min: "close_min"
}

const COL_INDEX = {
    id: 0,
    location_no: 1,
    location_name: 2,
    item_no: 3,
    item_name: 4,
    open_hour: 5,
    open_min: 6,
    close_hour: 7,
    close_min: 8
}

const SHEET_INDEX = {
    Roskilde: 0,
    MenyHerning: 1,
    MenyBagsaerd: 2,
    CoworkingNoahs: 3
}

const DB = {
    dbName: 'db_noahs',
    tableRoskilde: 'roskilde',
    tableMenyHerning: 'meny_herning',
    tableMenyBagsaerd: 'meny_bagsaerd',
    tableCoworkingNoahs: 'coworking_noahs',
}

const LOCATION = {
    roskilde: {
        no: 1,
        name: 'DSB Roskilde'
    },
    menyHerning: {
        no: 2,
        name: 'MENY Herning'
    },
    menyBagsaerd: {
        no: 3,
        name: 'MENY Bagsaerd'
    },
    coworkingNoahs: {
        no: 4,
        name: 'Coworking Noahs'
    },
}

module.exports = {
    DB,
    LOCATION,
    COL_NAME,
    COL_INDEX,
    SHEET_INDEX
}