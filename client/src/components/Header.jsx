import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShoppingBag, faUser } from "@fortawesome/free-solid-svg-icons";

function Header() {
  return (
    <>
      <header className="font-main flex items-center justify-between border-b-[0.5px] border-b-slate-600/20 px-4 py-3 sm:px-8 sm:py-4">
        <h1 className="text-[1.2rem] font-[500]">Kart🛍️</h1>
        <ul className="flex items-center justify-center gap-6 sm:gap-8">
          <li className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-600/10 sm:h-10 sm:w-10">
            <img className="h-5 w-5" src="/icons/france.png" alt="" />
          </li>
          <li className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-600/10 text-[1.2rem] sm:h-10 sm:w-10">
            <FontAwesomeIcon className="h-5 w-5" icon={faUser} />
          </li>
          <li className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-600/10 text-[1.2rem] sm:h-10 sm:w-10">
            <FontAwesomeIcon className="h-5 w-5" icon={faShoppingBag} />
          </li>
        </ul>
      </header>
    </>
  );
}

export default Header;
