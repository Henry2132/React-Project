import Account from "../account";
import DashBoard from "../dashboard";
import LeftMenu from "../left-menu";
import MenuSideBar from "../menu-sidebar";

const Profile = () => {
  return (
    <div className="bg-[#F5F5F5] min-h-screen flex">
      <aside className="w-52 bg-white shadow-md">
        <LeftMenu />
      </aside>

      <main className="flex flex-col flex-1 min-w-0">
        <section>
          <MenuSideBar />
        </section>

        <div className="flex lg:flex-row flex-col p-6 gap-6 min-w-0">
          <section className="w-1/3 min-w-0">
            <Account />
          </section>
          <section className="lg:w-2/3 w-full min-w-0 overflow-hidden">
            <DashBoard />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Profile;
