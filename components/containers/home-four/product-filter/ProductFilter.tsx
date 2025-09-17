"use client";
import { useState, SetStateAction, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { productsData } from "@/public/data/product-data";
// import ProductFilterButtons from "./ProductFilterButtons";
import { AnimatePresence, motion } from "framer-motion";



const ProductFilterButtons = ({ handleClick, active }: any) => {

  const getInitialFiles2 = () => []; // Empty array (potential issue)

  const [files2, setFiles2] = useState<({ category: string })[]>([]); // Empty object array

  // const [files2, setFiles2] = useState<any[]>([]);
  const [displayTitles, setDisplayTitles] = useState<any[]>([]);


  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await fetch('/api/files');
        const data = await res.json();
        setFiles2(data);
        setDisplayTitles(data);
      } catch (error) {
        console.error('Failed to fetch files:', error);
      }
    };

    fetchFiles();
  }, []);


const categories = ["All", ...new Set(displayTitles.map(item => item.category))];


console.log(displayTitles, "displayTitles")

// const categories = ["All", "Consumer", "Economic", "Foodservice Insights", "Impact", "Technology & Innovation"];

  const items =  categories;

  return (
    <div className="product-filter__wrapper justify-content-start justify-content-lg-end">
      {items.map((item, index) => (
        <button
          aria-label="Filter Product"
          className={active === item.toLowerCase() ? " active" : ""}
          onClick={() => handleClick(item.toLowerCase())}
          key={index}
        >
          {item}
        </button>
      ))}
    </div>
  );
};




const ProductFilter = () => {

  const [displayData, setDisplayData] = useState<any[]>([]);

  const getInitialFiles = () => []; // Empty array (potential issue)

  const [files, setFiles] = useState<({ category: string })[]>([]); // Empty object array
  // const getInitialFiles = () => [];
  //
  // const [files, setFiles] = useState<string[]>(getInitialFiles);

  // const [files, setFiles] = useState<string>([]);

  const [active, setActive] = useState("all");

  const handleCategoryClick = (category: SetStateAction<string>) => {
    if (category === active) return;
    setActive(category);
    setDisplayData([]);

    if (category === "all") {
      setDisplayData(files);
      return;
    }

    // console.log(files,"filter")


    const filteredData = files.filter((item) => {
      return item.category.toString().toLowerCase() === category.toString().toLowerCase();
    });

  //   const filteredData = files.filter((item) =>
  //   item?.category?.toLowerCase() === category.toLowerCase()
  // );

    console.log(filteredData,"filteredData")

    setTimeout(() => {
      setDisplayData(filteredData);
    }, 600);
  };

  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const res = await fetch('/api/files');
        const data = await res.json();
        setFiles(data);
        setDisplayData(data);
      } catch (error) {
        console.error('Failed to fetch files:', error);
      }
    };

    fetchFiles();
  }, []);

  return (
    <section className="section pt-20 pb-20 product-filter">
      <div className="container">
        <div className="row gaper justify-content-end">

          <div className="col-12 col-lg-12">
            <ProductFilterButtons
              active={active}
              handleClick={handleCategoryClick}
            />
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <motion.div className="product-item-wrapper" layout>
              <AnimatePresence>
                {displayData.map((item) => {
                  return (
                    <motion.div
                      className="product-filter__single grid-item-main "
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.6 }}
                      transition={{ duration: 0.6 }}
                    >
                      <div className="thumb">
                        <Link target="_blank" href={item.productLink}>
                          <Image width={800} height={800}	style={{objectFit: "contain"}} src={item.productImage} alt="Image" priority />
                        </Link>
                        <button>
                          {/*<span className="material-symbols-outlined">
                            favorite
                          </span>*/}
                        </button>
                      </div>
                      <div className="content">
                        <h4>
                          <Link href="product-single">{item.title}</Link>
                        </h4>
                          <Link target="_blank" href={item.productLink}><h5 className="small">VIEW PDF</h5></Link>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFilter;
