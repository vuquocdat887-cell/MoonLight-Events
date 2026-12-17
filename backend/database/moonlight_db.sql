CREATE DATABASE moonlight_db;

USE moonlight_db;

CREATE TABLE
  users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    avatar VARCHAR(255) NOT NULL,
    gender TINYINT(1) DEFAULT 0,
    phone VARCHAR(20),
    role VARCHAR(20) DEFAULT 'user',
    status VARCHAR(20) DEFAULT 'active',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE
  countries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  );

CREATE TABLE
  religions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  );

CREATE TABLE
  festivals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    countryId INT,
    religionId INT,
    startDate DATE,
    endDate DATE,
    description TEXT,
    history TEXT,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (countryId) REFERENCES countries (id) ON DELETE SET NULL,
    FOREIGN KEY (religionId) REFERENCES religions (id) ON DELETE SET NULL
  );

CREATE TABLE
  categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  );

CREATE TABLE
  festival_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    festivalId INT NOT NULL,
    categoryId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (festivalId) REFERENCES festivals (id) ON DELETE CASCADE,
    FOREIGN KEY (categoryId) REFERENCES categories (id) ON DELETE CASCADE
  );

CREATE TABLE
  favorites (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    festivalId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (festivalId) REFERENCES festivals (id) ON DELETE CASCADE
  );

CREATE TABLE
  feedbacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    festivalId INT NOT NULL,
    content TEXT,
    rating INT CHECK (rating BETWEEN 1 AND 5),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE,
    FOREIGN KEY (festivalId) REFERENCES festivals (id) ON DELETE CASCADE
  );

CREATE TABLE
  feedbacksLikes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    feedbacksId INT NOT NULL,
    userId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (feedbacksId) REFERENCES feedbacks (id) ON DELETE CASCADE,
    FOREIGN KEY (userId) REFERENCES users (id) ON DELETE CASCADE
  );

CREATE TABLE
  files (
    id INT AUTO_INCREMENT PRIMARY KEY,
    linkUrl VARCHAR(255) NOT NULL,
    festivalId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (festivalId) REFERENCES festivals (id) ON DELETE CASCADE
  );

CREATE TABLE
  images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    linkUrl VARCHAR(255) NOT NULL,
    festivalId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (festivalId) REFERENCES festivals (id) ON DELETE CASCADE
  );

CREATE TABLE
  downloads (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT,
    fileId INT NOT NULL,
    downloadedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users (id) ON DELETE SET NULL,
    FOREIGN KEY (fileId) REFERENCES files (id) ON DELETE CASCADE
  );

CREATE TABLE
  faq (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question VARCHAR(255) NOT NULL,
    answer TEXT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

CREATE TABLE
  visitors (userId INT);

------------------------
INSERT INTO
  users (email, password, name, avatar, role, phone)
VALUES
  (
    'admin@gmail.com',
    '$2y$10$KWscKAo5mXmZJYibQor6CeVuOSXug6l6vDIeeOy5yhfn8mpsgavCW',
    'đđz',
    '',
    'super_admin',
    '0123456789'
  ),
  (
    'user@gmail.com',
    '$2y$10$KWscKAo5mXmZJYibQor6CeVuOSXug6l6vDIeeOy5yhfn8mpsgavCW',
    'hùng vui vẻ',
    '/moonlight/publics/images/HungVuiVe.png',
    'user',
    '0123456789'
  ),
  (
    'user1@gmail.com',
    '$2y$10$KWscKAo5mXmZJYibQor6CeVuOSXug6l6vDIeeOy5yhfn8mpsgavCW',
    'nam baby',
    '',
    'user',
    '0123456789'
  ),
  (
    'user2@gmail.com',
    '$2y$10$KWscKAo5mXmZJYibQor6CeVuOSXug6l6vDIeeOy5yhfn8mpsgavCW',
    'duyAV',
    '/moonlight/publics/images/DuyAV.png',
    'user',
    '0123456789'
  ),
  (
    'user3@gmail.com',
    '$2y$10$KWscKAo5mXmZJYibQor6CeVuOSXug6l6vDIeeOy5yhfn8mpsgavCW',
    'dũng sick',
    '',
    'user',
    '0123456789'
  );

INSERT INTO
  countries (name, description)
VALUES
  (
    'Vietnam',
    'Quốc gia Đông Nam Á với lịch sử lâu đời và văn hóa đa dạng.'
  ),
  (
    'USA',
    'Quốc gia phát triển với xã hội đa văn hóa.'
  ),
  (
    'Japan',
    'Quốc gia châu Á nổi bật với sự kết hợp giữa truyền thống và hiện đại.'
  ),
  (
    'Brazil',
    'Quốc gia lớn ở Nam Mỹ với nền văn hóa phong phú.'
  ),
  (
    'South Korea',
    'Quốc gia phát triển nhanh với công nghệ và văn hóa đặc trưng.'
  ),
  (
    'Germany',
    'Quốc gia châu Âu nổi tiếng về kinh tế và kỹ thuật.'
  ),
  (
    'India',
    'Quốc gia Nam Á với dân số lớn và văn hóa đa dạng.'
  ),
  (
    'Thailand',
    'Quốc gia Đông Nam Á có nền văn hóa đặc trưng.'
  ),
  (
    'Ireland',
    'Quốc gia châu Âu với lịch sử và văn hóa lâu đời.'
  ),
  (
    'China',
    'Quốc gia đông dân với nền văn minh cổ đại.'
  ),
  (
    'Mongolia',
    'Quốc gia thảo nguyên rộng lớn ở Trung Á.'
  ),
  (
    'Mexico',
    'Quốc gia Bắc Mỹ với nền văn hóa Latin đặc sắc.'
  ),
  (
    'World',
    'Các quốc gia và khu vực trên toàn thế giới.'
  );

INSERT INTO
  religions (name, description)
VALUES
  (
    'Christian',
    'Kitô giáo, tôn giáo lớn dựa trên niềm tin vào Chúa Jesus Christ.'
  ),
  (
    'Buddhist',
    'Phật giáo, tôn giáo dựa trên lời dạy của Đức Phật về giác ngộ và từ bi.'
  ),
  (
    'Islam',
    'Hồi giáo, tôn giáo thờ Allah và dựa trên kinh Qur''an.'
  ),
  (
    'Catholic',
    'Công giáo, nhánh lớn của Kitô giáo với trung tâm là Vatican.'
  ),
  (
    'Hindu',
    'Ấn Độ giáo, tôn giáo cổ xưa với nhiều thần linh và lễ hội truyền thống.'
  ),
  (
    'None',
    'Không thuộc tôn giáo nào, mang tính văn hóa hoặc truyền thống.'
  );

INSERT INTO
  festivals (
    name,
    countryId,
    religionId,
    startDate,
    endDate,
    description,
    history
  )
VALUES
  (
    'Tet Nguyen Dan',
    1,
    6,
    '2026-02-03',
    '2026-02-28',
    'Tết Nguyên Đán là lễ hội truyền thống quan trọng nhất của người Việt Nam',
    'Tết Nguyên Đán có lịch sử hàng nghìn năm, đánh dấu thời khắc chuyển giao giữa năm cũ và năm mới theo âm lịch. Đây là dịp để mọi người sum họp gia đình, tưởng nhớ tổ tiên và gửi gắm những mong ước tốt đẹp cho một năm mới an khang, thịnh vượng. Trước Tết, các gia đình thường dọn dẹp nhà cửa, trang trí hoa đào, hoa mai, cây quất và chuẩn bị nhiều món ăn truyền thống như bánh chưng, bánh tét, mứt Tết. Trong những ngày đầu năm, người dân đi chúc Tết họ hàng, lì xì trẻ nhỏ, du xuân và tham gia nhiều hoạt động văn hóa đặc sắc. Không khí Tết luôn rộn ràng, ấm áp và mang đậm bản sắc dân tộc, trở thành nét đẹp không thể thiếu trong đời sống người Việt.'
  ),
  (
    'Easter',
    6,
    1,
    '2026-04-05',
    '2026-04-06',
    'Easter là lễ Phục Sinh quan trọng nhất trong Kitô giáo',
    'Lễ Phục Sinh là một trong những ngày lễ quan trọng nhất của Kitô giáo, tưởng niệm sự phục sinh của Chúa Jesus sau khi bị đóng đinh. Nguồn gốc lễ này xuất hiện từ những thế kỷ đầu Công nguyên và gắn liền với đức tin về sự sống mới, hy vọng và cứu rỗi. Ngày nay, Easter được tổ chức rộng rãi với thánh lễ, trứng phục sinh và nhiều hoạt động cộng đồng. Đây là biểu tượng của niềm tin, hy vọng và sự tái sinh trong đời sống tôn giáo. Tại Đức cũng như nhiều quốc gia phương Tây, Easter không chỉ mang ý nghĩa thiêng liêng mà còn là dịp lễ hội truyền thống gắn kết gia đình. Người dân thường tham dự thánh lễ tại nhà thờ, trang trí trứng phục sinh đầy màu sắc, tổ chức trò chơi săn trứng cho trẻ em và trao nhau những món quà ngọt ngào từ hình tượng thỏ Easter Bunny. Không khí lễ hội diễn ra ấm áp, vui tươi nhưng vẫn trang nghiêm, tạo nên một trong những dịp lễ được mong chờ nhất trong năm.'
  ),
  (
    'Songkran',
    8,
    2,
    '2026-04-13',
    '2026-04-15',
    'Songkran là Tết cổ truyền của Thái Lan',
    'Songkran có nguồn gốc từ văn hóa Ấn Độ và lịch mặt trời cổ xưa. Lễ hội đánh dấu năm mới truyền thống, thường diễn ra vào tháng 4 hằng năm. Ban đầu Songkran mang ý nghĩa thanh tẩy, cầu may và kính trọng người lớn tuổi, sau này nổi tiếng toàn cầu với các hoạt động té nước sôi động trên đường phố. Lễ hội mang ý nghĩa gột rửa những điều không may của năm cũ và cầu chúc may mắn, bình an cho năm mới. Trong dịp này, người dân thường đến chùa làm lễ, dâng thức ăn cho các nhà sư, té nước chúc phúc cho người thân và tham gia các hoạt động văn hóa sôi động trên đường phố. Hình ảnh mọi người vui vẻ té nước cho nhau đã trở thành biểu tượng nổi tiếng của Songkran, thu hút đông đảo du khách từ khắp nơi trên thế giới. Không khí lễ hội luôn náo nhiệt, tươi vui và đậm đà bản sắc văn hóa Thái Lan.'
  ),
  (
    'Holi',
    7,
    5,
    '2026-03-15',
    '2026-03-17',
    'Holi là lễ hội sắc màu nổi tiếng của Ấn Độ',
    'Holi là lễ hội truyền thống của Ấn Độ có lịch sử hàng nghìn năm, gắn với Hindu giáo và biểu tượng chiến thắng của cái thiện trước cái ác. Lễ hội diễn ra vào mùa xuân, đánh dấu sự tái sinh của thiên nhiên và khởi đầu mới trong năm. Từ xa xưa, Holi đã là dịp để cộng đồng sum họp, xóa bỏ hiềm khích và tăng cường tình đoàn kết. Ngày nay, Holi nổi tiếng khắp thế giới với hoạt động ném bột màu, té nước, ca hát và nhảy múa trong bầu không khí sôi động. Với sắc màu rực rỡ và tinh thần gắn kết, Holi trở thành một trong những biểu tượng văn hóa đặc sắc nhất của Ấn Độ.'
  ),
  (
    'Chuseok',
    5,
    6,
    '2026-09-24',
    '2026-09-26',
    'Chuseok là Tết Trung Thu truyền thống của Hàn Quốc.',
    'Chuseok là lễ hội mùa thu truyền thống quan trọng của Hàn Quốc, có nguồn gốc từ xã hội nông nghiệp cổ đại và phong tục tạ ơn mùa màng bội thu. Từ hàng nghìn năm trước, đây đã là dịp các gia đình sum họp, tưởng nhớ tổ tiên và cầu mong cuộc sống sung túc. Qua nhiều thế kỷ, Chuseok trở thành một trong những ngày lễ lớn nhất Hàn Quốc với các nghi thức cúng lễ, thăm mộ tổ tiên và chia sẻ giá trị gia đình. Ngày nay, người dân thường mặc hanbok, thưởng thức bánh songpyeon và tham gia các trò chơi dân gian truyền thống.'
  ),
  (
    'Oktoberfest',
    6,
    6,
    '2026-09-19',
    '2026-10-04',
    'Oktoberfest là lễ hội bia lớn nhất thế giới.',
    'Oktoberfest bắt nguồn từ thành phố Munich, Đức vào năm 1810 nhân dịp lễ cưới của Thái tử Ludwig và Công chúa Therese. Sự kiện ban đầu là lễ hội cộng đồng với đua ngựa và tiệc mừng dành cho người dân, sau đó được tổ chức thường niên nhờ sự yêu thích rộng rãi. Qua thời gian, Oktoberfest phát triển thành lễ hội bia lớn nhất thế giới, thu hút hàng triệu du khách mỗi năm. Ngày nay, sự kiện nổi tiếng với bia truyền thống Bavaria, ẩm thực đặc sắc, trang phục lederhosen và không khí náo nhiệt đậm chất Đức.'
  ),
  (
    'Cherry Blossom Festival',
    3,
    6,
    '2026-03-25',
    '2026-04-10',
    'Lễ hội hoa anh đào tại Nhật Bản',
    'Cherry Blossom Festival có nguồn gốc từ truyền thống ngắm hoa anh đào của Nhật Bản, được duy trì qua nhiều thế kỷ như biểu tượng của vẻ đẹp và sự ngắn ngủi của cuộc sống. Vào mùa xuân, người dân tụ họp dưới tán hoa để picnic, thưởng ngoạn thiên nhiên và chào đón năm mới đầy hy vọng. Từ Nhật Bản, lễ hội hoa anh đào đã lan rộng ra nhiều quốc gia và trở thành sự kiện văn hóa thu hút đông đảo du khách mỗi năm.'
  ),
  (
    'Carnival Rio',
    4,
    4,
    '2026-02-13',
    '2026-02-17',
    'Carnival Rio là lễ hội hóa trang lớn nhất thế giới.',
    'Carnival Rio là lễ hội nổi tiếng của Brazil, hình thành từ sự kết hợp giữa truyền thống châu Âu, văn hóa Phi châu và bản sắc Latin America. Ban đầu đây là dịp ăn mừng trước mùa Chay của Kitô giáo, sau đó phát triển thành sự kiện đường phố sôi động bậc nhất thế giới. Ngày nay, Carnival Rio nổi tiếng với các đoàn diễu hành samba, trang phục rực rỡ và bầu không khí cuồng nhiệt thu hút hàng triệu người tham dự.'
  ),
  (
    'Lantern Festival',
    10,
    2,
    '2026-02-11',
    '2026-02-11',
    'Lễ hội đèn lồng của Trung Quốc',
    'Lantern Festival có lịch sử hơn hai nghìn năm tại Trung Quốc, diễn ra vào rằm tháng Giêng âm lịch để khép lại chuỗi ngày mừng năm mới. Ban đầu lễ hội gắn với nghi thức cầu phúc, xua đuổi điều xấu và tôn vinh ánh sáng trong đời sống tinh thần. Qua thời gian, Lantern Festival trở nên nổi tiếng với hoạt động treo đèn lồng, giải câu đố và thưởng thức bánh trôi ngọt truyền thống trong không khí đoàn viên.'
  ),
  (
    'Halloween',
    2,
    6,
    '2026-10-31',
    '2026-10-31',
    'Halloween là lễ hội hóa trang nổi tiếng',
    'Halloween có nguồn gốc từ lễ hội Samhain của người Celt cổ đại cách đây hơn 2.000 năm tại Ireland và Scotland. Người xưa tin rằng vào đêm 31/10 ranh giới giữa thế giới người sống và linh hồn trở nên mong manh nên họ đốt lửa lớn và hóa trang để xua đuổi ma quỷ. Khi Kitô giáo lan rộng, lễ này dần gắn với All Hallows` Eve và phát triển thành Halloween hiện đại. Ngày nay, Halloween nổi tiếng toàn cầu với hoạt động hóa trang, khắc bí ngô và xin kẹo Trick-or-Treat.'
  ),
  (
    'Mid-Autumn Festival',
    10,
    6,
    '2026-09-21',
    '2026-09-21',
    'Tết Trung Thu là lễ hội đoàn viên',
    'Mid-Autumn Festival có lịch sử hơn 3.000 năm, bắt nguồn từ các nghi lễ tạ ơn mùa màng và tục ngắm trăng tại Trung Hoa cổ đại. Lễ hội dần trở thành dịp sum họp gia đình, thưởng trăng và cầu mong hạnh phúc, đoàn viên. Theo thời gian, Tết Trung Thu lan rộng sang nhiều nước châu Á như Việt Nam, Hàn Quốc và Nhật Bản với những nét riêng. Ngày nay, lễ hội nổi bật với bánh trung thu, đèn lồng và các hoạt động vui chơi dành cho trẻ em.'
  ),
  (
    'Thanksgiving',
    2,
    1,
    '2026-11-26',
    '2026-11-26',
    'Thanksgiving là ngày lễ Tạ Ơn truyền thống',
    'Thanksgiving bắt nguồn từ bữa tiệc thu hoạch năm 1621 giữa những người Pilgrim tại Plymouth và người bản địa Wampanoag ở Bắc Mỹ. Đây là dịp tạ ơn vì mùa màng bội thu và sự giúp đỡ trong giai đoạn khó khăn đầu tiên. Đến thế kỷ 1 lễ này được Hoa Kỳ công nhận là ngày lễ quốc gia và sau đó lan sang Canada với thời điểm khác nhau. Ngày nay, Thanksgiving là dịp sum họp gia đình với bữa tối truyền thống gồm gà tây, khoai tây nghiền và bánh bí ngô.'
  ),
  (
    'St Patrick`s Day',
    9,
    1,
    '2026-03-17',
    '2026-03-17',
    'Ngày Thánh Patrick của Ireland',
    'St. Patrick`s Day tưởng niệm Thánh Patrick, vị thánh bảo trợ đã góp phần truyền bá Kitô giáo tại Ireland vào thế kỷ thứ 5. Ban đầu đây là ngày lễ tôn giáo của người Ireland, sau đó phát triển thành lễ hội văn hóa tôn vinh bản sắc dân tộc Ireland trên toàn thế giới. Những đoàn người nhập cư Ireland đã mang ngày lễ này đến Mỹ, Canada và nhiều quốc gia khác. Ngày nay, St. Patrick`s Day nổi tiếng với màu xanh lá, diễu hành đường phố và các hoạt động âm nhạc sôi động.'
  ),
  (
    'Naadam Festival',
    11,
    6,
    '2026-07-11',
    '2026-07-13',
    'Naadam là lễ hội truyền thống của Mông Cổ',
    'Naadam gắn liền với ba môn thể thao đặc trưng gồm đấu vật, đua ngựa và bắn cung. Đây là sự kiện văn hóa quan trọng được tổ chức hằng năm nhằm tôn vinh tinh thần thượng võ, sức mạnh và lối sống du mục lâu đời của người Mông Cổ. Trong dịp lễ hội, những đô vật khoác trang phục truyền thống tranh tài quyết liệt, các kỵ sĩ điều khiển ngựa phi nước đại trên thảo nguyên rộng lớn và các cung thủ thể hiện kỹ năng bắn cung chính xác. Bên cạnh các cuộc thi, người dân còn ca hát, nhảy múa và tham gia nhiều hoạt động cộng đồng sôi động. Naadam không chỉ là ngày hội thể thao mà còn là biểu tượng văn hóa đầy tự hào của Mông Cổ.'
  ),
  (
    'Labour Day Celebration',
    13,
    6,
    '2026-05-01',
    '2026-05-01',
    'Ngày Quốc tế Lao động',
    'Ngày 1/5 được tổ chức tại nhiều quốc gia như một ngày tôn vinh người lao động. Các hoạt động thường bao gồm diễu hành, nghỉ lễ và các chương trình vinh danh đóng góp của công nhân trong xã hội.'
  ),
  (
    'Obon Festival',
    3,
    2,
    '2026-08-13',
    '2026-08-16',
    'Obon là lễ hội tưởng nhớ tổ tiên Nhật Bản',
    'Obon có lịch sử hơn 500 năm và bắt nguồn từ Phật giáo, mang ý nghĩa linh hồn người đã khuất quay về thăm gia đình. Trong dịp lễ, người dân dọn dẹp mộ phần, thắp đèn lồng và chuẩn bị lễ cúng. Nhiều nơi tổ chức múa Bon Odori và các hoạt động cộng đồng. Khi kết thúc lễ hội, đèn hoa đăng được thả trôi để tiễn linh hồn trở về thế giới bên kia.'
  );

INSERT INTO
  categories (name)
VALUES
  ('Văn hóa'),
  ('Âm nhạc'),
  ('Ẩm thực'),
  ('Truyền thống'),
  ('Theo mùa'),
  ('Xã hội');

INSERT INTO
  festival_categories (festivalId, categoryId)
VALUES
  (1, 1),
  (1, 4),
  (2, 4),
  (3, 1),
  (4, 1),
  (5, 4),
  (6, 3),
  (7, 5),
  (8, 2),
  (9, 4),
  (10, 1),
  (11, 4),
  (12, 4),
  (13, 1),
  (14, 1),
  (15, 6),
  (16, 4);

INSERT INTO
  favorites (userId, festivalId)
VALUES
  (1, 4),
  (2, 1),
  (3, 2);

INSERT INTO
  feedbacks (userId, festivalId, content, rating)
VALUES
  (3, 9, 'có ai là nữ không anh là nam đây', 5),
  (
    3,
    2,
    'mọi người không nên đi lễ hội này nha năm ngoái đi mình vừa đá được đôi dép thì lại bị đá mất đôi giày',
    2
  ),
  (
    2,
    4,
    'chơi về mệt quá ghé qua sông hằng làm ngụm nước tẩy giun thì còn gì bằng',
    5
  ),
  (
    4,
    1,
    'sao mình người vn mà chưa nghe lễ hội này bao giờ nhỉ :((',
    4
  );

INSERT INTO
  feedbacksLikes (feedbacksId, userId)
VALUES
  (1, 1),
  (2, 3),
  (3, 2),
  (2, 3),
  (1, 4);

INSERT INTO
  files (linkUrl, festivalId)
VALUES
  ('/moonlight/publics/files/thanksgiving.pdf', 12),
  ('/moonlight/publics/files/tet.pdf', 1),
  ('/moonlight/publics/files/halloween.pdf', 10),
  ('/moonlight/publics/files/moon.pdf', 11),
  ('/moonlight/publics/files/easter.pdf', 2),
  ('/moonlight/publics/files/lantern.pdf', 9),
  ('/moonlight/publics/files/sakura.pdf', 7),
  ('/moonlight/publics/files/oktoberfest.pdf', 6),
  ('/moonlight/publics/files/obon.pdf', 16),
  ('/moonlight/publics/files/holi.pdf', 4),
  ('/moonlight/publics/files/Labour.pdf', 15),
  ('/moonlight/publics/files/naadam.pdf', 14),
  ('/moonlight/publics/files/patrick.pdf', 13),
  ('/moonlight/publics/files/rio.pdf', 8),
  ('/moonlight/publics/files/songkran.pdf', 3),
  ('/moonlight/publics/files/chuseok.pdf', 5);

INSERT INTO
  images (linkUrl, festivalId)
VALUES
  ('/moonlight/publics/images/chuseok.jpg', 5),
  ('/moonlight/publics/images/Labour.jpg', 15),
  ('/moonlight/publics/images/naadam.jpg', 14),
  ('/moonlight/publics/images/patrick.webp', 13),
  ('/moonlight/publics/images/rio.jpg', 8),
  ('/moonlight/publics/images/songkran.webp', 3),
  ('/moonlight/publics/images/holi.webp', 4),
  ('/moonlight/publics/images/obon.webp', 16),
  ('/moonlight/publics/images/oktoberfest.jpeg', 6),
  ('/moonlight/publics/images/sakura.webp', 7),
  ('/moonlight/publics/images/lantern.webp', 9),
  ('/moonlight/publics/images/easter.webp', 2),
  ('/moonlight/publics/images/moon.jpg', 11),
  ('/moonlight/publics/images/halloween.webp', 10),
  ('/moonlight/publics/images/tet.jpg', 1),
  ('/moonlight/publics/images/thanksgiving.webp', 12);

INSERT INTO
  downloads (userId, fileId)
VALUES
  (1, 1),
  (1, 11),
  (2, 10),
  (2, 12),
  (3, 15),
  (3, 16),
  (4, 10),
  (4, 8),
  (5, 2),
  (5, 5);

INSERT INTO
  faq (question, answer)
VALUES
  (
    'Website này dùng để làm gì?',
    'Dùng để xem thông tin và tìm hiểu các lễ hội trên thế giới.'
  ),
  (
    'Tôi có cần đăng ký tài khoản không?',
    'Bạn có thể xem cơ bản không cần đăng ký, nhưng cần tài khoản để thích và bình luận.'
  ),
  (
    'Làm sao để tải tài liệu lễ hội?',
    'Truy cập vào trang chi tiết lễ hội và bấm nút tải file PDF.'
  ),
  (
    'Tôi có thể gửi feedback ở đâu?',
    'Bạn vào trang lễ hội và sử dụng phần feedback bên dưới.'
  ),
  (
    'Dữ liệu lễ hội có được cập nhật không?',
    'Có, dữ liệu được admin cập nhật thường xuyên từ hệ thống.'
  ),
  (
    'Tôi có thể tìm lễ hội theo quốc gia không?',
    'Có, bạn có thể lọc lễ hội theo từng quốc gia trong mục tìm kiếm.'
  ),
  (
    'Trang web có hỗ trợ nhiều ngôn ngữ không?',
    'Hiện tại chỉ hỗ trợ tiếng Việt, các ngôn ngữ khác sẽ được cập nhật sau.'
  ),
  (
    'Làm sao để xem lịch lễ hội sắp diễn ra?',
    'Bạn vào trang danh sách lễ hội và chọn bộ lọc "Sắp diễn ra".'
  );