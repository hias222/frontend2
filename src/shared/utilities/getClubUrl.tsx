import getRandomString from "./getRandomString";

function GetClubUrl(base_url: string | undefined, route_path: string | undefined): string {

    var no_cache_string = getRandomString(10)

    if (route_path !== undefined && route_path === "xxxx") {
        return "https://result.swimdata.de/clubs.php?nc=" + no_cache_string
    }
    else {
        return base_url + "/splashdata/" + route_path + "/club/index.html?nc=" + no_cache_string
    }
}


export default GetClubUrl;