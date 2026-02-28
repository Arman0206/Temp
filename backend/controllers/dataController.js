// package installation
const reviewer = require("npm-code-analyser");

async function solver (req, res) {
    try  {

        let { codeString } = req.body;
        if (!code) {
            // code is empty string
            return res.json({error : "empty code, please write something"})
        }
        const report = await reviewer.analyse(codeString);
        const delta = await reviewer.diff(codeString, report.formatted);
        return res.status(200).json({ok : true, report, delta});
    }
    catch (err) {
        return res.json({error : "Server error"});
    }
}

async function solve_path (req, res) {
    try {
        const path = "../public/test.py"
        
        
        const report = await reviewer.analyseFile(path);
        const delta = await reviewer.diff(codeString, report.formatted);
        return res.status(200).json({ok:true, report, delta});
        
    }
    catch (err) {
        return res.json({error : "Server error"});
    }
}

module.exports.solver = solver;
module.exports.solve_path = solve_path;