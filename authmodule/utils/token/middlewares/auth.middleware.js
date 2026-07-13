import jwt from "jsonwebtoken";

export const decodeToken = async (authorization) => {
  // تشيك: هل التوكن بادئ بكلمة Bearer؟
  if (!authorization.startsWith("Bearer")) {
    return BadRequestException("InValidAuthintication");
  }

  // قص الكلمة الزيادة واطلع بالتوكن الصافي
  const token = authorization.split(" ")[1];
  if (!token) {
    return BadRequestException("In_Valid authintication");
  }

  // فك التشفير بتاع التوكن بمفتاح السيرفر
  const payload = jwt.verify(token, process.env.SECRET_KEY);
  // استخراج الـ ID اللي كنا دافنينه جوه التوكن
  const userId = payload._id;

  // روح هات اليوزر ده من الداتا بيز بالـ ID بتاعه
  const user = await User.findById(userId);
  if (!user) {
    return NotFoundException("user not found");
  }

  // رجّع اليوزر النضيف اللي لقيناه
  return { user };
};

export const middleware = async (req, res, next) => {
  // لقط التوكن اللي جاي في الـ headers من بره
  const authorization = req.headers.authorization;
  // ابعته للدالة اللي فوق واستناها تفك شفرته وتجيب اليوزر
  const { user } = await decodeToken(authorization);
  // احقن اليوزر جوه الـ req عشان الكل يشوفه بعد كدا
  req.user = user;
  // اديله الضوء الأخضر يعدي للمرحلة اللي بعدها
  next();
};

export const authorization = (roles = []) => {
  return (req, res, next) => {
    // اطبع الأدوار المسموح ليها تدخل عشان تتأكد منها
    console.log({ roles });
    // عدّي الطلب للخطوة الجاية
    next();
  };
};
