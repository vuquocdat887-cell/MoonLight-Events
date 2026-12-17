import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import {
  getFestivals,
  getFavorites,
  getUsers,
  getFeedbacks,
  getFeedbacksLikes,
  getReligions,
  getCountries,
  getImg,
  getFile,
  getCategories,
  getFeatured,
  getDownload,
  getFiltered,
  getFAQ,
} from "../api/getApi";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [festivals, setFestivals] = useState([]);
  const [countries, setCountries] = useState([]);
  const [religions, setReligions] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [feedbacksLikes, setFeedbacksLikes] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [download, setDownload] = useState([]);
  const [categories, setCategories] = useState([]);
  const [users, setUsers] = useState([]);
  const [images, setImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [faq, setFAQ] = useState([]);
  const [filters, setFilters] = useState(() => ({
    countryId: "",
    religionId: "",
    month: "",
    sort: "all",
    search: "",
    categories: [],
  }));
  const [filtered, setFiltered] = useState([]);

  const fetchFestivals = useCallback(async () => {
    const res = await getFestivals();
    setFestivals(res.data);
  }, []);
  const fetchFavorites = useCallback(async () => {
    const res = await getFavorites();
    setFavorites(res.data);
  }, []);
  const fetchUser = useCallback(async () => {
    const res = await getUsers();
    setUsers(res.data);
  }, []);
  const fetchFeedbacks = useCallback(async (id) => {
    const res = await getFeedbacks();
    setFeedbacks(res.data);
  }, []);
  const fetchFeedbacksLikes = useCallback(async () => {
    const res = await getFeedbacksLikes();
    setFeedbacksLikes(res.data);
  }, []);
  const fetchReligions = useCallback(async () => {
    const res = await getReligions();
    setReligions(res.data);
  }, []);
  const fetchCountries = useCallback(async () => {
    const res = await getCountries();
    setCountries(res.data);
  }, []);
  const fetchCategories = useCallback(async () => {
    const res = await getCategories();
    setCategories(res.data);
  }, []);
  const fetchDownload = useCallback(async () => {
    const res = await getDownload();
    setDownload(res.data);
  }, []);
  const fetchFeatured = useCallback(async () => {
    const res = await getFeatured();
    setFeatured(res.data);
  }, []);
  const fetchImgs = useCallback(async () => {
    const res = await getImg();
    setImages(res.data);
  }, []);
  const fetchFiles = useCallback(async () => {
    const res = await getFile();
    setFiles(res.data);
  }, []);
  const fetchFAQ = useCallback(async () => {
    const res = await getFAQ();
    setFAQ(res.data);
  }, []);
  useEffect(() => {
    fetchFestivals();
    fetchCategories();
    fetchCountries();
    fetchReligions();
    fetchFeedbacksLikes();
    fetchFeedbacks();
    fetchUser();
    fetchFavorites();
    fetchDownload();
    fetchFeatured();
    fetchImgs();
    fetchFiles();
    fetchFAQ(); 
  }, []);

  useEffect(() => {
    const fetchFiltered = async () => {
      const data = await getFiltered(filters);
      setFiltered(data.data);
    };

    fetchFiltered();
  }, [filters]);

  return (
    <DataContext.Provider
      value={{
        fetchFAQ,
        fetchFeedbacks,
        fetchFavorites,
        fetchFeedbacksLikes,
        fetchCountries,
        fetchReligions,
        fetchCategories,
        fetchUser,
        fetchFiles,
        fetchImgs,
        festivals,
        favorites,
        filters,
        feedbacks,
        faq,
        users,
        categories,
        feedbacksLikes,
        countries,
        religions,
        filtered,
        featured,
        download,
        images,
        files,
        setFeedbacks,
        setFiltered,
        setFilters,
        setUsers,
        setReligions,
        setCountries,
        setCategories,
        setFiles,
        setImages,
        setFAQ
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
