import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styles from './CatImage.module.css';

function CatImage() {
const [imageUrl, setImageUrl] = useState('');
 const [loading, setLoading] = useState(false);

const fetchCatImage = async () => {
setLoading(true);
try {
const response = await axios.get('https://api.thecatapi.com/v1/images/search');
 setImageUrl(response.data[0].url);
    } catch (error) {
     console.error('Ошибка при загрузке изображения кошки:', error);
    } finally {
      setLoading(false);
}
  };

  useEffect(() => {
    fetchCatImage();
  }, []);

  return (
   <div className={styles.container}>
     <h2 className={styles.title}>Случайная кошка</h2>
     {loading ? (
       <p className={styles.loading}>Загрузка...</p>
    ) : (
       <img src={imageUrl} alt="Случайная кошка" className={styles.image}/>
        )}
 <button className={styles.button} onClick={fetchCatImage} disabled={loading}>
  Показать новую кошку
 </button>
</div>
);
}

export default CatImage;
