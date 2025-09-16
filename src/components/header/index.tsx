import { Button } from "../ui/button";

const Header = ()=>{
    return(
        <div className="bg-white p-5  flex justify-between">
            <a className="text-[#00706E] cursor-pointer mt-1">AVW3</a>
            <Button className="bg-[#009E99] rounded-full px-10 cursor-pointer text-xs focus:0">Connect</Button>
        </div>
    )
}

export default Header;