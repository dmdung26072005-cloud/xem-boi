/* Câu luận do trang soạn, dựa trên tính chất sao trong Tử Vi Đẩu Số Tân Biên. Mỗi sao có 12 câu, theo thứ tự cung LaSo.CUNG. */
(function (g) {
  const CHU = {
    'Mệnh': 'tính cách và khí chất gốc', 'Phụ Mẫu': 'cha mẹ, bề trên và sự nâng đỡ khi còn nhỏ', 'Phúc Đức': 'đời sống tinh thần, họ hàng và phúc phần', 'Điền Trạch': 'nhà cửa, đất đai và nền nếp gia đình',
    'Quan Lộc': 'công việc và con đường sự nghiệp', 'Nô Bộc': 'bạn bè, đồng nghiệp và người cộng tác', 'Thiên Di': 'đi xa, giao tiếp và cách người ngoài nhìn bạn', 'Tật Ách': 'thể trạng và những áp lực cần đề phòng',
    'Tài Bạch': 'tiền bạc, cách kiếm và cách giữ', 'Tử Tức': 'con cái và những gì bạn vun trồng', 'Phu Thê': 'hôn nhân và người bạn đời', 'Huynh Đệ': 'anh chị em và bạn thân' };
  const SAO = {
    'Tử Vi': { net: 'Đế tinh, thuộc Thổ. Chủ uy quyền, tài lộc và phúc đức.', cau: [
      'Bạn có phong thái đĩnh đạc, tự trọng cao và quen đứng ra quyết định. Điều cần học là nghe lời trái ý.', 'Cha mẹ hoặc người trên có uy, kỳ vọng nhiều ở bạn nhưng cũng là chỗ dựa vững.', 'Tinh thần hướng thượng, trọng danh dự. Họ hàng thường có người đứng mũi chịu sào.', 'Nhà cửa khang trang dần theo thời gian, bạn thích nơi ở có thể diện.',
      'Hợp vị trí quản lý hoặc công việc được tự chủ. Càng được giao quyền càng làm tốt.', 'Bạn bè, cộng sự có người giỏi giang và cá tính. Nên hợp tác ngang hàng, tránh ra lệnh.', 'Ra ngoài được nể trọng, dễ gặp người có địa vị giúp đỡ.', 'Nền sức khỏe khá. Điều đáng lưu ý là sự căng thẳng vì ôm việc.',
      'Kiếm tiền đàng hoàng, chi tiêu cũng hào phóng. Hợp nguồn thu ổn định hơn là đánh nhanh.', 'Con cái có chí khí, muốn được tôn trọng. Dạy bằng gương tốt hơn bằng lệnh.', 'Người bạn đời có chủ kiến và địa vị. Hai bên cần nhường nhau quyền quyết định.', 'Anh chị em có người thành đạt, có thể nương tựa khi cần.'] },
    'Thiên Cơ': { net: 'Thiện tinh, thuộc Mộc. Chủ mưu trí, sự khéo léo và tình anh em.', cau: [
      'Bạn nhanh trí, ham học, tính toán chu đáo. Điểm yếu là nghĩ nhiều và hay đổi ý.', 'Cha mẹ khéo léo, hiểu biết, dạy con bằng lý lẽ.', 'Đầu óc ít khi nghỉ. Học một môn tĩnh tâm sẽ có lợi lâu dài.', 'Nhà cửa có thể thay đổi vài lần, hợp nơi gần cây xanh, yên tĩnh.',
      'Hợp nghề dùng trí: kế hoạch, kỹ thuật, tư vấn, giảng dạy.', 'Cộng sự lanh lợi nhưng dễ thay đổi. Việc chung nên ghi rõ thỏa thuận.', 'Ra ngoài linh hoạt, gặp cơ hội nhờ quen biết và ứng biến.', 'Chú ý giấc ngủ và thần kinh, nhất là lúc lo nghĩ kéo dài.',
      'Kiếm tiền bằng chất xám và sự khéo tay. Tiền vào ra nhanh, nên có sổ sách.', 'Con cái sáng dạ, hiếu động, cần được giải thích hơn là áp đặt.', 'Người bạn đời thông minh, khéo nói. Hôn nhân bền khi hai người còn chuyện để trò chuyện.', 'Đây là cung hợp của sao này: anh em thuận, hay bàn bạc với nhau.'] },
    'Thái Dương': { net: 'Mặt trời, thuộc Hỏa. Chủ quan lộc, sự sáng suốt, tượng cho cha và nam giới.', cau: [
      'Bạn thẳng thắn, rộng rãi, thích giúp người và thích được ghi nhận. Cần giữ sức vì hay cho đi quá mức.', 'Bóng dáng người cha đậm nét, ảnh hưởng lớn tới chí hướng của bạn.', 'Tâm hồn cởi mở, trọng công bằng. Niềm vui đến từ việc có ích.', 'Hợp nhà thoáng, nhiều ánh sáng. Gia sản có liên quan tới bên cha.',
      'Hợp việc có tiếng nói trước đám đông: quản lý, giáo dục, truyền thông, công vụ.', 'Bạn bè đông, nhiều người tốt bụng, song bạn thường cho nhiều hơn nhận.', 'Ra ngoài sáng sủa, dễ được biết tên. Đi xa có lợi cho danh.', 'Lưu ý mắt, huyết áp và thói quen thức khuya.',
      'Tiền đến theo danh tiếng. Bạn coi trọng thể diện nên cần đặt hạn mức chi tiêu.', 'Con cái năng động, hướng ngoại, có chí.', 'Người bạn đời nhiệt tình, bận việc ngoài. Nên dành thời gian riêng cho nhau.', 'Anh chị em có người nổi trội, hay lo cho cả nhà.'] },
    'Vũ Khúc': { net: 'Tài tinh, thuộc Kim. Chủ tiền tài, sự cương quyết và khả năng thực thi.', cau: [
      'Bạn cứng cỏi, thực tế, nói là làm. Nên mềm lời hơn để người khác dễ gần.', 'Cha mẹ nghiêm, trọng kỷ luật, tình cảm ít nói thành lời.', 'Tinh thần tự lực, khó ngồi yên. Hạnh phúc đến khi biết cho mình nghỉ.', 'Có khả năng tự tay gây dựng nhà cửa, càng về sau càng vững.',
      'Hợp tài chính, kỹ thuật, kinh doanh, quân đội và nghề cần sự quyết đoán.', 'Bạn bè ít nhưng chắc. Tiền bạc với bạn nên rõ ràng.', 'Ra ngoài gan dạ, dám làm, có cơ hội kiếm tiền phương xa.', 'Để ý đường hô hấp, xương khớp và va chạm khi vận động.',
      'Đây là cung hợp của sao này: có tài kiếm và giữ tiền, làm giàu bằng sự bền bỉ.', 'Con cái độc lập, cứng tính. Nên gần gũi hơn là ra điều kiện.', 'Hai người đều có cái tôi mạnh. Kết hôn chín chắn thường hợp hơn.', 'Anh chị em mỗi người một hướng, giúp nhau bằng việc làm hơn lời nói.'] },
    'Thiên Đồng': { net: 'Phúc tinh, thuộc Thủy. Chủ phúc thọ, sự ôn hòa và đổi thay.', cau: [
      'Bạn hiền hòa, dễ mến, thích sống thoải mái. Cần thêm quyết tâm để đi hết việc đã bắt đầu.', 'Cha mẹ hiền, gia đình ít khắt khe.', 'Đây là cung hợp của sao này: biết vui với điều nhỏ, về sau càng an nhàn.', 'Nhà cửa có thay đổi, trước ít sau nhiều, hợp chốn yên bình.',
      'Hợp dịch vụ, chăm sóc, giáo dục, nghệ thuật. Có thể đổi nghề trước khi ổn định.', 'Bạn bè dễ chịu, hòa đồng, vui là chính.', 'Đi xa gặp người tốt, thích du lịch và chỗ mới.', 'Chú ý tiêu hóa và việc ăn uống theo cảm xúc.',
      'Tiền đến từ từ, càng lớn tuổi càng khá. Không hợp mạo hiểm.', 'Con cái ngoan, tình cảm, gần gũi cha mẹ.', 'Người bạn đời nhẹ nhàng, có phần trẻ con. Hai người hợp kiểu bầu bạn.', 'Anh chị em hòa thuận, ít tranh giành.'] },
    'Liêm Trinh': { net: 'Tù tinh và cũng là đào hoa thứ hai, thuộc Hỏa. Chủ quan lộc, kỷ luật và pháp lý.', cau: [
      'Bạn liêm khiết, nóng tính, yêu ghét rõ ràng. Giữ được bình tĩnh thì việc khó cũng xong.', 'Cha mẹ nghiêm, có lúc bất đồng. Cần khoảng cách vừa đủ.', 'Nội tâm mạnh, hay tự xét mình. Tránh để bụng chuyện cũ.', 'Giấy tờ nhà đất nên làm cẩn thận, đừng tin lời nói suông.',
      'Hợp pháp luật, hành chính, kỹ thuật, quản trị, nơi cần nguyên tắc.', 'Chọn bạn kỹ. Người hợp thì rất trung thành.', 'Ra ngoài quyết liệt, dễ có đối thủ nhưng cũng dễ có tiếng.', 'Lưu ý tim mạch, máu huyết và sự nóng giận.',
      'Tiền kiếm được nhờ cạnh tranh và kỷ luật. Tránh vay mượn mập mờ.', 'Con cái cá tính, cần khuôn phép rõ nhưng công bằng.', 'Tình cảm mãnh liệt, dễ ghen. Hôn nhân cần sự tin cậy hơn là kiểm soát.', 'Anh chị em thẳng tính, thương nhau mà hay cãi.'] },
    'Thiên Phủ': { net: 'Kho của trời, thuộc Thổ. Chủ tài lộc, uy quyền và sự giữ gìn.', cau: [
      'Bạn đôn hậu, thận trọng, biết tích lũy. Đôi khi quá an toàn nên lỡ dịp.', 'Cha mẹ chu đáo, lo được cho con đủ đầy.', 'Tinh thần vững, trọng nền nếp, được hưởng phúc ấm.', 'Rất hợp giữ nhà đất, tài sản tăng dần theo năm.',
      'Hợp quản trị, tài chính, nhân sự, việc cần sự tin cậy lâu dài.', 'Cộng sự đáng tin, có người giúp quán xuyến.', 'Ra ngoài được tin tưởng, dễ gặp quý nhân có của.', 'Thể trạng tốt. Để ý dạ dày và cân nặng.',
      'Giỏi giữ tiền. Tài sản tích lũy đều, ít biến động lớn.', 'Con cái hiền, biết lo xa.', 'Người bạn đời đảm đang, chín chắn, hôn nhân ổn định.', 'Anh chị em hòa hợp, có người khá giả.'] },
    'Thái Âm': { net: 'Mặt trăng, thuộc Thủy. Chủ điền trạch, sự dịu dàng, tượng cho mẹ và nữ giới.', cau: [
      'Bạn tinh tế, giàu cảm xúc, ưa cái đẹp. Dễ giữ buồn trong lòng nên cần người để tâm sự.', 'Người mẹ có ảnh hưởng sâu tới bạn.', 'Đời sống nội tâm phong phú, hợp nghệ thuật và sự yên tĩnh.', 'Đây là cung hợp của sao này: có duyên với nhà đất, thích chăm chút tổ ấm.',
      'Hợp sáng tạo, tài chính, bất động sản, chăm sóc, nghiên cứu.', 'Bạn bè tinh tế, nhiều bạn nữ giúp đỡ.', 'Ra ngoài kín đáo mà có duyên, đi xa dễ nhớ nhà.', 'Để ý nội tiết, mắt và tâm trạng lên xuống.',
      'Tiền tích từng chút, giỏi giữ của. Nguồn thu ổn định hợp hơn.', 'Con cái tình cảm, nhạy cảm, cần lời dịu dàng.', 'Người bạn đời dịu dàng, lãng mạn. Cần nói ra điều mình muốn.', 'Anh chị em thương nhau, nhất là chị em gái.'] },
    'Tham Lang': { net: 'Đào hoa tinh, thuộc Thủy. Chủ ham muốn, tài hoa, họa phúc đan xen.', cau: [
      'Bạn đa tài, hoạt bát, ham trải nghiệm. Chọn ít mà làm sâu thì thành công lớn hơn.', 'Cha mẹ quảng giao, phóng khoáng, đôi khi bận bịu bên ngoài.', 'Nhiều ham thích, khó thấy đủ. Có một môn để theo lâu sẽ an hơn.', 'Nhà cửa thay đổi theo ý thích. Tránh mua bán vì ngẫu hứng.',
      'Hợp kinh doanh, giải trí, bán hàng, ngoại giao, nghề cần duyên.', 'Bạn bè đủ kiểu, vui nhưng phải biết chọn.', 'Ra ngoài rất có duyên, nhiều cuộc gặp mở ra cơ hội.', 'Lưu ý gan thận, rượu bia và sinh hoạt thất thường.',
      'Kiếm tiền nhanh, tiêu cũng nhanh. Nên trích tiết kiệm ngay khi có.', 'Con cái lanh lợi, có năng khiếu, ham chơi.', 'Tình cảm nồng nhiệt. Kết hôn khi đã hiểu mình muốn gì sẽ bền hơn.', 'Anh chị em vui vẻ, mỗi người một sở thích.'] },
    'Cự Môn': { net: 'Ám tinh, thuộc Thủy. Chủ ngôn ngữ, phân tích và thị phi.', cau: [
      'Bạn có tài ăn nói, óc phản biện, nhìn ra chỗ sai. Lời nói là vốn quý, cũng là chỗ dễ vướng.', 'Với cha mẹ hay có tranh luận. Nói chậm lại thì hiểu nhau hơn.', 'Hay nghi ngờ, suy xét. Tìm hiểu tới nơi thì lòng yên.', 'Chuyện nhà đất nên xem kỹ hợp đồng, tránh tranh chấp.',
      'Hợp luật, giảng dạy, báo chí, tư vấn, nghiên cứu, bán hàng bằng lời.', 'Bạn bè dễ có lời qua tiếng lại. Giữ kín chuyện riêng.', 'Ra ngoài nhờ khẩu tài mà nên việc, nhưng tránh tranh hơn thua.', 'Để ý đường tiêu hóa, răng miệng, cổ họng.',
      'Kiếm tiền bằng lời nói và chuyên môn. Tiền bạc phải có giấy tờ.', 'Con cái hay hỏi, lý sự, cần được lắng nghe.', 'Vợ chồng dễ cãi vì lời. Đặt nguyên tắc không nói nặng khi giận.', 'Anh chị em hay bất đồng ý kiến, bớt so đo thì ấm.'] },
    'Thiên Tướng': { net: 'Ấn tinh, thuộc Thủy. Chủ quan lộc, phúc thiện và sự phò tá.', cau: [
      'Bạn chỉn chu, nghĩa hiệp, thích giúp và giữ lẽ phải. Đừng vì nể mà nhận quá nhiều.', 'Cha mẹ đàng hoàng, hay làm việc thiện.', 'Lòng nhân hậu, thích cuộc sống có trật tự.', 'Nhà cửa tươm tất, gọn gàng, có của ăn của để.',
      'Hợp trợ lý cấp cao, hành chính, y tế, pháp lý, dịch vụ chất lượng.', 'Có người cộng sự tận tâm. Bạn cũng là người bạn tốt.', 'Ra ngoài được quý mến, hay gặp người đỡ đần.', 'Lưu ý da, tiết niệu và việc quên chăm mình.',
      'Tiền đủ đầy nhờ uy tín. Hợp làm cùng người khác hơn là đơn độc.', 'Con cái lễ phép, biết điều.', 'Người bạn đời tử tế, có phong độ. Hôn nhân dựa trên tôn trọng.', 'Anh chị em biết nhường nhịn, giúp nhau.'] },
    'Thiên Lương': { net: 'Ấm tinh, thuộc Mộc. Chủ phụ mẫu, phúc thọ và sự che chở.', cau: [
      'Bạn điềm đạm, nhân hậu, hay khuyên bảo người khác. Nhớ rằng không phải ai cũng muốn được khuyên.', 'Đây là cung hợp của sao này: cha mẹ thọ, thương con, có nếp nhà.', 'Có phúc ấm, gặp khó thường có người gỡ giúp.', 'Có thể được thừa hưởng nhà đất hoặc nền nếp từ đời trước.',
      'Hợp y, giáo dục, công tác xã hội, thanh tra, tư vấn.', 'Bạn bè lớn tuổi, chín chắn, cho lời khuyên tốt.', 'Đi xa bình an, có quý nhân che chở.', 'Sức bền tốt, chuyện nặng dễ hóa nhẹ. Vẫn nên khám định kỳ.',
      'Không quá ham tiền, vẫn đủ dùng. Tiền chính đáng thì bền.', 'Con cái hiền, sống có trách nhiệm.', 'Người bạn đời chững chạc, có thể chênh tuổi hoặc già dặn hơn tuổi.', 'Anh chị em bảo ban nhau, có người như cha mẹ thứ hai.'] },
    'Thất Sát': { net: 'Tướng tinh, thuộc Kim. Chủ uy vũ, sự quyết liệt và bước ngoặt.', cau: [
      'Bạn can đảm, độc lập, dám đi đường khó. Chậm một nhịp trước khi quyết sẽ bớt trả giá.', 'Sớm tự lập, với cha mẹ có khoảng cách nhưng nể nhau.', 'Trong lòng luôn muốn chinh phục. Tập nghỉ ngơi là một kỹ năng.', 'Nhà cửa phải tự tạo, trước vất vả sau vững.',
      'Hợp khởi nghiệp, quân đội, kỹ thuật, phẫu thuật, thể thao, việc áp lực cao.', 'Cộng sự giỏi nhưng khó tính. Phân quyền rõ thì được việc.', 'Ra ngoài oai phong, dám tranh cơ hội.', 'Phòng va chạm, té ngã, và đừng gắng quá sức.',
      'Tiền đến theo từng đợt lớn nhỏ. Luôn giữ một khoản dự phòng.', 'Con cái cứng cỏi, tự lập sớm.', 'Yêu nhanh, quyết nhanh. Tìm hiểu kỹ và kết hôn muộn hơn thường hợp.', 'Anh chị em ít hoặc ở xa, ai cũng mạnh mẽ.'] },
    'Phá Quân': { net: 'Hao tinh, thuộc Thủy. Chủ phá cũ lập mới, hao tán và chuyện vợ chồng.', cau: [
      'Bạn dám thay đổi, không thích khuôn sẵn. Phá đi thì nhanh, hãy chuẩn bị cho phần dựng lại.', 'Xa cha mẹ sớm hoặc khác quan điểm, đi rồi lại hiểu nhau hơn.', 'Tinh thần không yên với lối mòn, cần dự án mới để thấy sống.', 'Hay sửa sang, chuyển chỗ ở. Mua nhà nên tính dài.',
      'Hợp đổi mới, sáng tạo, xây dựng, vận tải, việc mở đường.', 'Bạn bè đến rồi đi. Ai ở lại là người thật lòng.', 'Ra ngoài bạo dạn, càng đi xa càng mở mang.', 'Chú ý thương tích nhỏ và kiệt sức vì làm quá.',
      'Tiền vào nhiều ra nhiều. Nên tách quỹ đầu tư khỏi quỹ sống.', 'Con cái cá tính, thích tự làm theo ý mình.', 'Hôn nhân nhiều thử thách, cần cùng nhau đổi mới thay vì đổi người.', 'Anh chị em mỗi người mỗi ngả, nên chủ động giữ liên lạc.'] }
  };
  const SANG = { M: ['miếu', 'rất sáng, tính tốt bộc lộ trọn vẹn'], V: ['vượng', 'sáng, dễ phát huy mặt mạnh'], D: ['đắc', 'khá sáng, làm được việc'], B: ['bình hòa', 'ở mức trung bình, tùy sao đi cùng'], H: ['hãm', 'tối, mặt yếu dễ lộ nên cần nỗ lực hơn'] };
  const HOA = { 'Hóa Lộc': 'thêm duyên may và nguồn lợi', 'Hóa Quyền': 'thêm quyền chủ động và sức cạnh tranh', 'Hóa Khoa': 'thêm tiếng tốt, học vấn và người đỡ đầu', 'Hóa Kỵ': 'là nơi dễ vướng bận, hiểu lầm, nên cẩn trọng hơn' };
  const PHU = {
    'Lộc Tồn': 'có của để dành, tính cẩn thận', 'Tả Phù': 'có người giúp sức', 'Hữu Bật': 'có người giúp sức', 'Văn Xương': 'lợi về học hành, giấy tờ', 'Văn Khúc': 'có khiếu văn chương, nghệ thuật', 'Thiên Khôi': 'có quý nhân nâng đỡ', 'Thiên Việt': 'có quý nhân nâng đỡ', 'Thiên Mã': 'nhiều dịch chuyển, năng động',
    'Kình Dương': 'quyết liệt, dễ va chạm', 'Đà La': 'việc hay chậm, cần kiên nhẫn', 'Hỏa Tinh': 'nóng vội, đến nhanh đi nhanh', 'Linh Tinh': 'lo ngầm, bức bối', 'Địa Không': 'hay hụt vào phút cuối, đừng quá kỳ vọng', 'Địa Kiếp': 'bất ngờ hao tổn, tránh mạo hiểm',
    'Đào Hoa': 'có duyên, được chú ý', 'Hồng Loan': 'có tin vui tình cảm', 'Thiên Hỷ': 'nhiều niềm vui', 'Cô Thần': 'cần khoảng riêng', 'Quả Tú': 'cần khoảng riêng', 'Thiên Hình': 'nghiêm khắc, trọng kỷ luật', 'Long Trì': 'thanh nhã', 'Phượng Các': 'thanh nhã', 'Tang Môn': 'dễ buồn lo', 'Bạch Hổ': 'gan góc, chịu áp lực', 'Thiên Khốc': 'dễ xúc động', 'Thiên Hư': 'hay lo xa' };

  function cung(ls, i) {
    const c = ls.cung[i], k = LaSo.CUNG.indexOf(c.ten), doi = ls.cung[(i + 6) % 12], out = [];
    const nguon = c.sao.length ? c.sao : doi.sao;
    if (!c.sao.length) out.push(`Cung này vô chính diệu, tức không có chính tinh. Theo lệ, mượn sao của cung ${doi.ten} đối diện để luận, và ảnh hưởng nhẹ hơn.`);
    nguon.forEach(s => {
      out.push(`${s.ten}: ${SAO[s.ten].cau[k]}`);
      if (c.sao.length) out.push(`${s.ten} ở cung ${c.chi} là ${SANG[s.sang][0]}: ${SANG[s.sang][1]}.`);
    });
    [...c.sao, ...c.phu].filter(s => s.hoa).forEach(s => out.push(`${s.hoa} đi cùng ${s.ten} ${HOA[s.hoa]}.`));
    const p = c.phu.filter(s => PHU[s.ten]);
    const noi = l => l.map(s => `${s.ten} (${PHU[s.ten]})`).join(', ');
    const cat = p.filter(s => s.loai === 'cat'), sat = p.filter(s => s.loai === 'sat'), khac = p.filter(s => !['cat', 'sat'].includes(s.loai));
    if (cat.length) out.push('Sao trợ lực: ' + noi(cat) + '.');
    if (sat.length) out.push('Sao gây khó: ' + noi(sat) + '.');
    if (khac.length) out.push('Sắc thái thêm: ' + noi(khac) + '.');
    if (c.tuan || c.triet) out.push(`Cung bị ${[c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean).join(' và ')} chặn: tốt xấu đều giảm bớt, kết quả thường đến muộn hơn.`);
    return out;
  }
  const SINH = { Kim: 'Thủy', Thủy: 'Mộc', Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim' }, KHAC = { Kim: 'Mộc', Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim' };
  function tongQuan(ls) {
    const m = ls.napAm.split(' ').pop(), c = ls.tenCuc.split(' ')[0], out = [];
    out.push(m === c ? `Bản mệnh và Cục cùng hành ${m}: người và hoàn cảnh hòa nhau.`
      : SINH[c] === m ? `Cục ${c} sinh Mệnh ${m}: hoàn cảnh nâng đỡ bạn, thường được xem là thuận.`
      : SINH[m] === c ? `Mệnh ${m} sinh Cục ${c}: bạn phải bỏ nhiều công sức cho hoàn cảnh.`
      : KHAC[m] === c ? `Mệnh ${m} khắc Cục ${c}: bạn làm chủ được hoàn cảnh nhưng tốn sức.`
      : `Cục ${c} khắc Mệnh ${m}: hoàn cảnh thử thách nhiều, cần bền chí.`);
    out.push(ls.thuanLy ? 'Âm dương thuận lý: cung Mệnh hợp với âm dương của năm sinh.' : 'Âm dương nghịch lý: cung Mệnh khác âm dương với năm sinh, sách coi là giảm bớt phần thuận lợi.');
    out.push(ls.menh === ls.than ? 'Mệnh và Thân cùng một cung: tính cách nhất quán từ trẻ tới già.' : `Thân đóng ở cung ${ls.cung[ls.than].ten}: từ khoảng sau 30 tuổi, ${CHU[ls.cung[ls.than].ten]} ảnh hưởng tới bạn nhiều hơn.`);
    return out;
  }
  function han(ls) {
    const h = ls.han; if (!h) return [];
    if (h.tuoi < 1) return ['Năm xem đang trước năm sinh, hãy chọn lại năm xem.'];
    const out = [], t = i => ls.cung[i], ten = i => (t(i).sao.map(s => s.ten).join(', ') || 'không có chính tinh');
    if (h.dai !== null) out.push(`Đại hạn ${t(h.dai).han} đến ${t(h.dai).han + 9} tuổi ở cung ${t(h.dai).ten} (${ten(h.dai)}). Mười năm này xoay quanh ${CHU[t(h.dai).ten]}.`);
    else out.push(`Ở tuổi ${h.tuoi}, đại hạn chưa khởi hoặc đã đi hết 12 cung.`);
    out.push(`Tiểu hạn năm ${h.ten} ở cung ${t(h.tieu).ten} (${ten(h.tieu)}). Chuyện nổi bật trong năm là ${CHU[t(h.tieu).ten]}.`);
    out.push(`Thái Tuế của năm đi qua cung ${t(h.tue).ten}, nên để ý thêm ${CHU[t(h.tue).ten]}.`);
    const f = [...new Set(h.dai !== null ? [h.dai, h.tieu] : [h.tieu])], all = f.flatMap(i => [...t(i).sao, ...t(i).phu]);
    const cat = all.filter(s => ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].includes(s.hoa) || s.loai === 'cat').length, sat = all.filter(s => s.hoa === 'Hóa Kỵ' || s.loai === 'sat').length;
    out.push(cat > sat ? `${f.length > 1 ? "Hai cung hạn" : "Cung hạn"} có ${cat} yếu tố trợ lực và ${sat} yếu tố gây khó: hợp để chủ động mở việc.` : cat === sat ? `${f.length > 1 ? "Hai cung hạn" : "Cung hạn"} có ${cat} yếu tố trợ lực và ${sat} yếu tố gây khó: nên đi chắc từng bước.` : `${f.length > 1 ? "Hai cung hạn" : "Cung hạn"} có ${cat} yếu tố trợ lực và ${sat} yếu tố gây khó: nên giữ sức, tránh quyết định vội.`);
    return out;
  }
  g.Luan = { CHU, SAO, SANG, PHU, HOA, cung, tongQuan, han };
})(globalThis);
