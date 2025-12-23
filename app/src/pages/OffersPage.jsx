import { useEffect, useState } from "react";
import {fetchData} from "../utils/fetch.jsx";
import {useLoading} from "../utils/useLoading.jsx";
import {useNavigate} from "react-router-dom";
import OfferSection from "../components/OfferSection.jsx";
import SearchBar from "../components/SearchBar.jsx";
import TransportSearchBar from "../components/TransportSearchBar.jsx";

function formatDate(date) {
    return date.toISOString().split("T")[0];
}

export default function OffersPage() {
    const [transportItems, setTransportItems] = useState([]);
    const [transportPage, setTransportPage] = useState(1);
    const [transportHasMore, setTransportHasMore] = useState(true);


    const [housingItems, setHousingItems] = useState([]);
    const [housingPage, setHousingPage] = useState(1);
    const [housingHasMore, setHousingHasMore] = useState(true);


    const [foodItems, setFoodItems] = useState([]);
    const [foodPage, setFoodPage] = useState(1);
    const [foodHasMore, setFoodHasMore] = useState(true);

    const [activitiesItems, setActivitiesItems] = useState([]);
    const [activitiesPage, setActivitiesPage] = useState(1);
    const [activitiesHasMore, setActivitiesHasMore] = useState(true);

    const navigate = useNavigate();
    const transportLoading = useLoading();
    const housingLoading = useLoading();
    const foodLoading = useLoading();
    const activitiesLoading = useLoading();

    const today = new Date();
    const weekLater = new Date();
    weekLater.setDate(today.getDate() + 7);

    const [search, setSearch] = useState({
        checkIn: formatDate(today),
        checkOut: formatDate(weekLater),
        region: "Київська область",
    });

    const [searchData, setSearchData] = useState({
        pointA: "Багачеве",
        pointB: "Черкаси",
        travelDate: "2025-12-25"
    });


    const fetchHousing = async (page = 1) => {
        await fetchData({
            url: `/api/housing/search?pageNumber=${page}`,
            method: "POST",
            body: search,
            navigate,
            onStart: housingLoading.start,
            onFinally: housingLoading.stop,
            onSuccess: data => {
                if (page === 1) {
                    setHousingItems(data);
                } else {
                    setHousingItems(prev => [...prev, ...data]);
                }

                setHousingHasMore(data.length > 0);
            }
        });
    };

    const fetchTransport = async (page = 1) => {
        await fetchData({
            url: `/api/transport/search?pageNumber=${page}`,
            method: "POST",
            body: searchData,
            navigate,
            onStart: transportLoading.start,
            onFinally: transportLoading.stop,
            onSuccess: data => {
                if (page === 1) {
                    setTransportItems(data);
                } else {
                    setTransportItems(prev => [...prev, ...data]);
                }

                setTransportHasMore(data.length > 0);
            }
        });
    };


    const loadMoreHousing = async () => {
        const nextPage = housingPage + 1;
        setHousingPage(nextPage);
        await fetchHousing(nextPage);
    };

    const loadMoreTransport = async () => {
        const nextPage = transportPage + 1;
        setTransportPage(nextPage);
        await fetchTransport(nextPage);
    };

    const onSearch = async () => {
        setHousingPage(1);
        setHousingHasMore(true);
        setTransportPage(1);
        setTransportHasMore(true);
        setFoodPage(1);
        setFoodHasMore(true);
        setActivitiesPage(1);
        setActivitiesHasMore(true);
        await fetchAll()
    };

    const fetchAll = async () => {
        await Promise.all([
            fetchTransport(transportPage),
            fetchHousing(housingPage),
            {/*fetchFood(foodPage),
            fetchActivities(activitiesPage)*/}
        ]);
    }


    useEffect(() => {
        fetchAll();
    }, [navigate]);

    return (
        <div className="px-[100px]">
            <SearchBar
                value={search}
                onChange={setSearch}
                onSearch={onSearch}
            />
            <OfferSection loading={housingLoading.loading} categoryName={"Проживання"} loadingMore={housingLoading.loading && housingItems.length > 0}
                          hasMore={housingHasMore}
                          onLoadMore={loadMoreHousing} items={housingItems} path={"/housing/details"}
                          checkIn={search.checkIn}
                          checkOut={search.checkOut}/>

            <TransportSearchBar
                value={searchData}
                onChange={setSearchData}
                onSearch={() => fetchTransport(1)}
            />
            <OfferSection loading={transportLoading.loading} categoryName={"Транспорт"}
                          loadingMore={transportLoading.loading && transportItems.length > 0}
                          hasMore={transportHasMore}
                          onLoadMore={loadMoreTransport} items={transportItems} path={"/transport/details"}/>

        </div>

    );
}
