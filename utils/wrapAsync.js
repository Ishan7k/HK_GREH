module.exports = (fn) => { //error handling using middleware of asyncWrap
    return (req,res,next) => {
        fn(req,res,next).catch(next); //has inbuit catchfn
    };
};