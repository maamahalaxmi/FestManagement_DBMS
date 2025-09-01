const Pool = require('pg').Pool;
const pool = new Pool({
    user: '21CS10050',
    host: '10.5.18.69',
    database: '21CS10050',
    password: '21CS10050',
    
    

});

module.exports = {
    query: (text, params) => {
        return pool.query(text, params);
    },
};