/* 78 lá Rider-Waite-Smith. Từ khóa dựa trên A. E. Waite, The Pictorial Key to the Tarot (1911); lời khuyên do trang soạn.
   Mỗi lá: id | tên Việt | xuôi | ngược | lời khuyên */
(function (g) {
  const T = `the-fool|Chàng Khờ|khởi đầu mới, liều lĩnh, hồn nhiên, bồng bột|bất cẩn, thờ ơ, trống rỗng|Cứ bước đi, nhưng nhìn xem trước mặt là đường hay là vực.
the-magician|Nhà Ảo Thuật|khéo léo, tự tin, ý chí, ngoại giao|bất an, mất uy tín, dùng tài sai chỗ|Bạn đã có đủ công cụ. Việc còn lại là bắt tay làm.
the-high-priestess|Nữ Tư Tế|bí mật, trực giác, im lặng, hiểu biết|hiểu nông, tự phụ, cảm xúc bốc đồng|Điều quan trọng chưa lộ ra. Hãy lắng nghe trước khi hỏi thêm.
the-empress|Hoàng Hậu|sinh sôi, hành động, nuôi dưỡng, bền lâu|điều rối được gỡ, do dự|Chăm điều bạn đã gieo, đừng nhổ lên xem rễ.
the-emperor|Hoàng Đế|ổn định, quyền lực, che chở, ý chí|thiếu chín chắn, bị cản trở, lòng nhân từ|Đặt ra khuôn khổ rõ ràng rồi giữ lấy nó.
the-hierophant|Giáo Hoàng|hôn ước, liên minh, người thầy, truyền thống|quá dễ dãi, yếu mềm, đồng thuận|Tìm người đi trước để hỏi, rồi tự kiểm lại bằng đời mình.
the-lovers|Tình Nhân|tình yêu, sức hút, vượt thử thách|lựa chọn dại dột, hôn sự trắc trở|Chọn điều hợp với giá trị của bạn, không chỉ điều hấp dẫn.
the-chariot|Cỗ Xe|chiến thắng, được phù trợ, tranh đấu|cãi vã, kiện tụng, thất bại|Giữ chắc dây cương: hai con vật kéo xe đang nhìn hai hướng.
strength|Sức Mạnh|can đảm, nghị lực, độ lượng, thành công|lạm quyền, yếu lòng, bất hòa|Dịu dàng mà kiên trì sẽ thắng được điều dữ dội.
the-hermit|Ẩn Sĩ|thận trọng, suy xét, đề phòng dối trá|giấu mình, sợ hãi, cẩn trọng thái quá|Lùi lại một thời gian để thấy rõ, nhưng nhớ quay về.
wheel-of-fortune|Bánh Xe Số Phận|vận may, thời cơ, đi lên|dồi dào, dư thừa|Vận đang chuyển. Hãy chuẩn bị để đón chứ đừng ngồi chờ.
justice|Công Lý|công bằng, chính trực, lẽ phải thắng|rắc rối pháp lý, thiên vị, quá nghiêm khắc|Nhìn vào chứng cứ, kể cả chứng cứ bất lợi cho bạn.
the-hanged-man|Người Treo|hy sinh, sáng suốt, trực giác, thử thách|ích kỷ, chạy theo đám đông|Đổi góc nhìn. Sự dừng lại này có ích.
death|Cái Chết|kết thúc, tàn lụi, chuyển hóa|trì trệ, uể oải, hy vọng tắt|Một giai đoạn khép lại. Lá này hiếm khi nói về cái chết thật.
temperance|Tiết Độ|điều độ, dung hòa, quản lý tốt|bất hòa, lợi ích xung đột|Pha trộn từ từ. Vội thêm một chút cũng hỏng.
the-devil|Ác Quỷ|dữ dội, ràng buộc, sức kéo định mệnh|yếu đuối, nhỏ nhen, mù quáng|Sợi xích lỏng hơn bạn nghĩ. Gọi tên thói quen đang giữ bạn.
the-tower|Tòa Tháp|biến cố bất ngờ, đổ vỡ, sự thật lộ ra|tai ương nhẹ hơn, áp bức|Thứ đổ là thứ xây sai nền. Lo an toàn trước, dựng lại sau.
the-star|Ngôi Sao|hy vọng, triển vọng sáng; Waite còn ghi mất mát|kiêu căng, bất lực|Hy vọng có cơ sở, miễn là bạn còn tiếp tục chăm nước.
the-moon|Mặt Trăng|ảo tưởng, lo sợ, điều ẩn giấu, nhầm lẫn|bất ổn, sai lầm nhỏ|Đừng quyết việc lớn khi còn mờ. Chờ thêm thông tin.
the-sun|Mặt Trời|niềm vui, hôn nhân tốt, mãn nguyện|vẫn vui nhưng nhẹ hơn|Tận hưởng và chia sẻ. Đây là lúc nói ra điều tốt đẹp.
judgement|Phán Xét|đổi mới, kết quả, đổi vị trí|yếu lòng, chần chừ, cân nhắc|Có tiếng gọi bạn đứng dậy. Trả lời đi, hoặc từ chối cho rõ.
the-world|Thế Giới|thành công chắc chắn, phần thưởng, hành trình|ì trệ, đứng yên một chỗ|Hoàn tất trọn vẹn chương này trước khi mở chương sau.
ace-of-wands|Át Gậy|sáng tạo, khởi nghiệp, nguồn cội|suy giảm, niềm vui vẩn đục|Bắt đầu khi lửa còn nóng, dù chỉ là bước nhỏ.
two-of-wands|Hai Gậy|tầm nhìn, giàu có mà chưa thỏa|bất ngờ, ngỡ ngàng, bối rối|Bạn đã có chỗ đứng. Hãy quyết xem có muốn đi xa hơn.
three-of-wands|Ba Gậy|buôn bán, hợp tác, mở rộng|hết khó nhọc, thất vọng tạm ngưng|Thuyền đã ra khơi. Chuẩn bị bến để đón về.
four-of-wands|Bốn Gậy|bình yên, sum họp, thịnh vượng|vẫn tốt: tăng tiến, hạnh phúc|Ăn mừng cùng người đã góp sức với bạn.
five-of-wands|Năm Gậy|cạnh tranh, vật lộn, tranh tài|tranh chấp, lừa mẹo, mâu thuẫn|Phân biệt đâu là tập trận, đâu là trận thật.
six-of-wands|Sáu Gậy|chiến thắng, tin vui, được công nhận|lo sợ, phản bội, chậm trễ|Nhận lời khen, rồi giữ lời hứa đi kèm.
seven-of-wands|Bảy Gậy|dũng cảm, tranh luận, giữ vị thế|bối rối, lo âu, thiếu quyết đoán|Bạn đứng ở thế cao. Đừng tự bước xuống.
eight-of-wands|Tám Gậy|tốc độ, tin nhanh, tiến tới đích|ghen tuông, cãi cọ trong nhà|Mọi việc đi nhanh. Trả lời sớm và ngắn gọn.
nine-of-wands|Chín Gậy|sức bền, phòng thủ, trì hoãn|trở ngại, nghịch cảnh|Bạn mệt nhưng gần xong. Giữ sức cho chặng cuối.
ten-of-wands|Mười Gậy|gánh nặng, áp lực của thành công|rắc rối, mưu mẹo|Đặt bớt xuống. Không phải bó gậy nào cũng của bạn.
page-of-wands|Tiểu Đồng Gậy|tin tức, người trung thành, háo hức|tin xấu, thiếu quyết đoán|Thử cái mới với tinh thần của người học việc.
knight-of-wands|Hiệp Sĩ Gậy|lên đường, đổi chỗ ở, bốc lửa|đứt đoạn, bất hòa|Đi thì đi, nhưng báo cho người ở lại.
queen-of-wands|Nữ Hoàng Gậy|ấm áp, đáng tin, giỏi việc|ghen tị, đối đầu, tháo vát|Sự ấm áp và tự tin của bạn sẽ kéo người khác lại gần.
king-of-wands|Vua Gậy|trung thực, tận tâm, dẫn dắt|tốt mà nghiêm khắc|Dẫn đầu bằng sự thẳng thắn, bớt nóng vội.
ace-of-cups|Át Cốc|niềm vui, tình cảm dồi dào, đủ đầy|lòng không thật, đổi thay|Mở lòng đón nhận, cốc đầy thì chia bớt.
two-of-cups|Hai Cốc|tình yêu, tình bạn, hòa hợp|lệch nhịp, thiếu qua lại|Gặp nhau ở giữa. Quan hệ tốt là có qua có lại.
three-of-cups|Ba Cốc|kết quả vui, chữa lành, ăn mừng|quá đà trong hưởng thụ|Gọi bạn bè. Niềm vui này cần người cùng dự.
four-of-cups|Bốn Cốc|chán chường, bão hòa, bỏ lỡ|điều mới, quan hệ mới|Có một chiếc cốc đang chìa ra mà bạn chưa nhìn.
five-of-cups|Năm Cốc|mất mát mà vẫn còn lại|tin tức, người cũ trở về|Buồn đủ rồi thì quay lại: vẫn còn hai chiếc cốc đứng.
six-of-cups|Sáu Cốc|kỷ niệm, tuổi thơ, niềm vui cũ|tương lai, đổi mới sắp tới|Lấy điều lành từ quá khứ, đừng dọn về ở đó.
seven-of-cups|Bảy Cốc|mơ mộng, nhiều lựa chọn, ảo ảnh|quyết tâm, có dự định rõ|Chọn một chiếc cốc và kiểm tra xem nó có thật.
eight-of-cups|Tám Cốc|rời đi, việc tưởng lớn hóa nhỏ|niềm vui lớn, tiệc tùng|Được phép đi khỏi điều không còn nuôi dưỡng bạn.
nine-of-cups|Chín Cốc|thỏa nguyện, đủ đầy, thuận lợi|sai sót, chân thành|Điều ước trong tầm tay. Hãy biết ơn khi nhận.
ten-of-cups|Mười Cốc|gia đình hạnh phúc, lòng yên ổn|phẫn nộ, bằng mặt không bằng lòng|Vun cho tổ ấm bằng thời gian, không chỉ bằng tiền.
page-of-cups|Tiểu Đồng Cốc|tin nhắn, ham học, tận tình|quyến rũ, dối trá|Đón nhận một cảm xúc lạ với sự tò mò.
knight-of-cups|Hiệp Sĩ Cốc|lời mời, lời ngỏ, người đang tới|mánh khóe, hai mặt|Lời ngỏ đẹp. Hãy xem việc làm có theo kịp lời nói.
queen-of-cups|Nữ Hoàng Cốc|yêu thương, thấu cảm, tận tụy|khó tin cậy, cảm xúc lệch|Thương người mà vẫn giữ bờ cho mình.
king-of-cups|Vua Cốc|trách nhiệm, rộng lượng, sáng tạo|gian dối, bất công|Bình tĩnh giữa sóng là món quà bạn trao cho người khác.
ace-of-swords|Át Kiếm|chiến thắng, sức mạnh, sự rõ ràng|thắng mà hại, quá đà|Nói thẳng sự thật, nhưng cầm kiếm bằng chuôi.
two-of-swords|Hai Kiếm|cân bằng, hòa hoãn, tạm dừng|dối trá, hai lòng|Bạn đang bịt mắt trước một lựa chọn. Tháo ra xem.
three-of-swords|Ba Kiếm|chia cách, tổn thương, trì hoãn|rối loạn, mất phương hướng|Cho mình buồn. Vết thương cần được thừa nhận mới lành.
four-of-swords|Bốn Kiếm|nghỉ ngơi, ẩn mình, cảnh giác|thận trọng, tiết kiệm|Nghỉ là một phần của việc, không phải bỏ việc.
five-of-swords|Năm Kiếm|mất mặt, thắng bẩn, tổn thất|dư âm mất mát|Hỏi xem trận này thắng rồi thì còn lại ai.
six-of-swords|Sáu Kiếm|chuyến đi, qua bờ khác, tìm lối|thú nhận, công khai|Rời vùng nước động. Mang theo điều cần thiết thôi.
seven-of-swords|Bảy Kiếm|mưu tính, kế hoạch dễ hỏng|lời khuyên tốt, tin đồn|Đường tắt có giá của nó. Xem lại kế hoạch.
eight-of-swords|Tám Kiếm|bị trói buộc, tin xấu, chỉ trích|bất an, điều không lường|Vòng kiếm không kín. Có lối ra nếu bạn thử nhích.
nine-of-swords|Chín Kiếm|lo âu, mất ngủ, thất vọng|nghi ngờ, xấu hổ|Nỗi sợ lúc nửa đêm thường to hơn thật. Hãy kể với ai đó.
ten-of-swords|Mười Kiếm|đau buồn, chạm đáy|lợi thế tạm thời, khá lên|Chuyện này đã hết mức rồi. Phía sau lá bài trời đang sáng.
page-of-swords|Tiểu Đồng Kiếm|cảnh giác, quan sát, dò xét|bất ngờ, chưa chuẩn bị|Tìm hiểu kỹ, nhưng đừng thành người soi mói.
knight-of-swords|Hiệp Sĩ Kiếm|dũng mãnh, xông thẳng, đối đầu|khinh suất, bất lực|Nhanh là tốt nếu bạn biết chắc đích đến.
queen-of-swords|Nữ Hoàng Kiếm|từng trải, cô đơn, sáng suốt|ác ý, định kiến|Rõ ràng và công bằng, thêm một chút dịu dàng.
king-of-swords|Vua Kiếm|phán xét, quyền hành, trí tuệ|tàn nhẫn, bội tín|Quyết bằng lý lẽ, và chịu trách nhiệm với quyết định đó.
ace-of-pentacles|Át Tiền|mãn nguyện, tiền tài, cơ hội thật|mặt trái của tiền bạc|Một hạt giống tốt. Gieo ngay, đừng cất trong túi.
two-of-pentacles|Hai Tiền|xoay xở, vui vẻ, tin nhắn|vui gượng, rối việc|Giữ nhịp. Nếu tung quá hai quả, bỏ bớt một.
three-of-pentacles|Ba Tiền|tay nghề, hợp tác, danh tiếng|tầm thường, làm qua loa|Làm cùng người giỏi và nghe góp ý của họ.
four-of-pentacles|Bốn Tiền|giữ của, an toàn, thừa kế|chậm trễ, cản trở|Giữ thì tốt, giữ chặt quá thì tay không nhận thêm được.
five-of-pentacles|Năm Tiền|thiếu thốn, khó khăn vật chất|hỗn độn, hoang phí|Bên cạnh có ô cửa sáng đèn. Hãy nhờ giúp đỡ.
six-of-pentacles|Sáu Tiền|quà tặng, chia sẻ, sung túc|tham muốn, ganh tị|Cho và nhận đều cần cân. Xem ai đang cầm cán cân.
seven-of-pentacles|Bảy Tiền|tiền bạc, buôn bán, chờ thu hoạch|lo lắng về khoản cho vay|Dừng lại đánh giá trước khi đổ thêm công sức.
eight-of-pentacles|Tám Tiền|chăm chỉ, học nghề, việc làm|hám danh, khôn vặt|Làm đi làm lại cho giỏi. Kết quả tới từ tay nghề.
nine-of-pentacles|Chín Tiền|an toàn, thành tựu, sáng suốt|lừa dối, kế hoạch hỏng|Tận hưởng khu vườn tự tay bạn trồng.
ten-of-pentacles|Mười Tiền|giàu có, gia đình, cơ nghiệp|rủi ro, mất mát, cờ bạc|Nghĩ dài hơn một đời người: bạn muốn để lại gì?
page-of-pentacles|Tiểu Đồng Tiền|học hành, chuyên cần, suy ngẫm|hoang phí, tin không vui|Học một kỹ năng dùng được thật.
knight-of-pentacles|Hiệp Sĩ Tiền|hữu ích, trách nhiệm, ngay thẳng|ì trệ, nản lòng|Chậm mà đều. Mỗi ngày một luống cày.
queen-of-pentacles|Nữ Hoàng Tiền|sung túc, rộng rãi, vững vàng|nghi ngờ, bất an|Chăm người khác từ chỗ mình đã đủ.
king-of-pentacles|Vua Tiền|bản lĩnh, giỏi kinh doanh, thành đạt|biến chất, hiểm nguy|Quản lý thứ bạn có cho tốt trước khi mở rộng.`;
  const EN = id => id.split('-').map(w => ['of'].includes(w) ? w : w[0].toUpperCase() + w.slice(1)).join(' ');
  const LA = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  const BO = {
    an: { ten: 'Ẩn chính', nghia: 'những bài học và bước ngoặt lớn' }, wands: { ten: 'Bộ Gậy', nghia: 'hành động, công việc và nhiệt huyết' }, cups: { ten: 'Bộ Cốc', nghia: 'tình cảm và các mối quan hệ' },
    swords: { ten: 'Bộ Kiếm', nghia: 'suy nghĩ, mâu thuẫn và lời nói' }, pentacles: { ten: 'Bộ Tiền', nghia: 'tiền bạc, tay nghề và đời sống vật chất' } };
  const BAI = T.split('\n').map((l, i) => { const [id, ten, xuoi, nguoc, khuyen] = l.split('|'); return { id, ten, en: EN(id), so: i < 22 ? LA[i] : '', bo: i < 22 ? 'an' : id.split('-').pop(), xuoi, nguoc, khuyen }; });
  const TRAI = {
    mot: { ten: 'Một lá', mo: 'Một câu trả lời ngắn cho hôm nay.', vi: [['Thông điệp', 'điều bạn nên để tâm lúc này']] },
    ba: { ten: 'Ba lá', mo: 'Quá khứ, hiện tại và hướng sắp tới.', vi: [['Quá khứ', 'điều đã dẫn tới tình huống này'], ['Hiện tại', 'điều đang diễn ra'], ['Sắp tới', 'hướng đi nếu mọi thứ tiếp diễn']] },
    tinh: { ten: 'Tình cảm', mo: 'Năm lá cho một mối quan hệ.', vi: [['Bạn', 'tâm thế của bạn'], ['Người ấy', 'điều người ấy đang mang theo'], ['Sợi dây', 'điều gắn hai người'], ['Trở ngại', 'điều cần gỡ'], ['Hướng đi', 'cách nên bước tiếp']] },
    celtic: { ten: 'Celtic Cross', mo: 'Mười lá theo cách trải trong sách của Waite.', vi: [['Bao trùm', 'ảnh hưởng chung quanh câu hỏi'], ['Cắt ngang', 'trở ngại'], ['Trên đầu', 'mục tiêu, hoặc điều tốt nhất có thể đạt'], ['Dưới chân', 'nền tảng đã có'], ['Phía sau', 'ảnh hưởng đang qua đi'], ['Phía trước', 'ảnh hưởng sắp tới'], ['Chính bạn', 'vị thế, thái độ của bạn'], ['Ngôi nhà', 'môi trường và người thân'], ['Hy vọng và nỗi sợ', 'điều bạn mong hoặc lo'], ['Kết quả', 'điều sẽ đến khi mọi ảnh hưởng gộp lại']] } };
  function xao(n) { // Fisher-Yates với bộ sinh ngẫu nhiên của trình duyệt, không thiên lệch
    const rnd = k => { const a = new Uint32Array(1), lim = Math.floor(4294967296 / k) * k; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % k; };
    const a = BAI.map((_, i) => i);
    for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n || 78).map(i => ({ la: BAI[i], nguoc: rnd(2) === 1 }));
  }
  const SO = { ace: ['Át', 'nhiều khởi đầu cùng lúc'], two: ['số Hai', 'sự lựa chọn và quan hệ đôi bên'], three: ['số Ba', 'hợp tác và mở rộng'], four: ['số Bốn', 'sự ổn định, cũng có thể là đứng yên'], five: ['số Năm', 'va chạm và thử thách'], six: ['số Sáu', 'sự hàn gắn, giúp đỡ'], seven: ['số Bảy', 'đánh giá lại và kiên trì'], eight: ['số Tám', 'chuyển động và nỗ lực'], nine: ['số Chín', 'giai đoạn gần hoàn tất'], ten: ['số Mười', 'một chu kỳ đã trọn'], page: ['Tiểu Đồng', 'tin tức và việc học'], knight: ['Hiệp Sĩ', 'hành động và di chuyển'], queen: ['Nữ Hoàng', 'người chăm sóc, sự chín chắn'], king: ['Vua', 'quyền quyết định'] };
  function tongKet(rut, vi) {
    const n = rut.length, out = [], dem = {};
    rut.forEach(r => { dem[r.la.bo] = (dem[r.la.bo] || 0) + 1; });
    if (n < 3) return out;
    const noi = i => { const r = rut[i], k = (r.nguoc ? r.la.nguoc : r.la.xuoi).split(/[,;]/)[0].trim(); return `${r.la.ten}${r.nguoc ? ' ngược' : ''} (${k})`; };
    if (vi) out.push(n === 3 ? `Câu chuyện bắt đầu từ ${noi(0)}, hiện ở ${noi(1)}, và đang đi về phía ${noi(2)}. Hãy hỏi mình: điều gì ở lá giữa cần giữ hoặc cần đổi để lá cuối diễn ra theo ý bạn?`
      : n === 5 ? `Bạn mang vào ${noi(0)}, người ấy mang vào ${noi(1)}, giữa hai người là ${noi(2)}. Điều cần gỡ là ${noi(3)}, và cách đi tiếp được gợi ý là ${noi(4)}.`
      : `Trọng tâm là ${noi(0)}, bị cản bởi ${noi(1)}. Gốc của chuyện là ${noi(3)}, ảnh hưởng đang qua là ${noi(4)}, sắp tới là ${noi(5)}. Bạn đứng ở ${noi(6)}, môi trường quanh bạn là ${noi(7)}. Điều hướng tới là ${noi(2)}, còn kết quả nghiêng về ${noi(9)}.`);
    if ((dem.an || 0) * 2 >= n) out.push(`Có ${dem.an} trên ${n} lá Ẩn chính: chuyện này lớn, nhiều phần ngoài tầm kiểm soát hằng ngày.`);
    const b = Object.keys(dem).filter(k => k !== 'an').sort((x, y) => dem[y] - dem[x])[0];
    if (b && dem[b] > 1 && dem[b] * 5 >= n * 2) out.push(`${BO[b].ten} xuất hiện ${dem[b]} lần: trọng tâm là ${BO[b].nghia}.`);
    const hang = {}; rut.forEach(r => { if (r.la.bo !== 'an') { const h = r.la.id.split('-')[0]; hang[h] = (hang[h] || 0) + 1; } });
    Object.entries(hang).filter(([, c]) => c > 1).forEach(([h, c]) => out.push(`Có ${c} lá ${SO[h][0]}: nhấn mạnh ${SO[h][1]}.`));
    if (b && n >= 5) { const vang = Object.keys(BO).filter(k => k !== 'an' && !dem[k]); if (vang.length && vang.length < 3) out.push(`Vắng ${vang.map(k => BO[k].ten).join(' và ')}: ${vang.map(k => BO[k].nghia).join('; ')} đang ít được để ý tới trong chuyện này.`); }
    const ng = rut.filter(r => r.nguoc).length;
    if (ng * 3 >= n * 2) out.push(`${ng} trên ${n} lá ngược: năng lượng đang bị chặn hoặc hướng vào trong, nên chậm lại.`); else if (ng) out.push(`${ng} trên ${n} lá ngược: phần này cần thêm thời gian hoặc cần nhìn lại từ bên trong.`);
    if (!ng) out.push('Không có lá ngược: mọi việc khá thông suốt.');
    if (out.length < 2) out.push('Các bộ bài khá cân nhau: câu chuyện có nhiều mặt, hãy đọc các lá nối tiếp nhau như một câu.');
    if (vi) out.push('Việc nên làm trước: ' + rut[n - 1].la.khuyen);
    return out;
  }
  g.Bai = { BAI, BO, TRAI, xao, tongKet };
})(globalThis);
