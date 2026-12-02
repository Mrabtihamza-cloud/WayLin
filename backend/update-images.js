import { pool } from './src/config/db.js';

const updateImages = async () => {
  try {
    // هنا حط السمية ديال السيارة والرابط الجديد ديال الصورة
    await pool.query(
      "UPDATE cars SET image_url = $1 WHERE name = $2",
      ["https://images.pexels.com/photos/1410034/pexels-photo-1410034.jpeg", "renautlclio"]
    );
    
    console.log('✅ تم تحديث الصورة بنجاح!');
    process.exit(0);
  } catch (error) {
    console.error('❌ وقع خطأ:', error);
    process.exit(1);
  }
};

updateImages();