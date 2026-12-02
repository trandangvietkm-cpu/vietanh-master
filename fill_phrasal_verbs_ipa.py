#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script tự động điền trường `exampleIpa` (IPA Anh-Mỹ chuẩn) cho toàn bộ 186 cụm động từ
còn lại trong `data/phrasal_verbs.js` (dùng cho ViệtAnh Master).

Tính năng an toàn:
- Tự động tạo bản sao lưu `data/phrasal_verbs.js.bak` trước khi ghi đè.
- Giữ nguyên toàn bộ các mục đã có `exampleIpa` (14 cụm Tuần 1 + 14 cụm Tuần 2 đã thêm tay).
  Nếu muốn ghi đè lại tất cả theo bảng chuẩn của script, chạy thêm cờ: --overwrite
- Chèn `exampleIpa` ngay sau trường `example` (trước `exampleVi`) để đẹp và đồng bộ.
- Tự động cập nhật chú thích đầu file từ `153 cụm động từ` thành `200 cụm động từ`.

Cách chạy trong Terminal VS Code (tại thư mục gốc dự án):
    python fill_phrasal_verbs_ipa.py
"""

import argparse
import json
import os
import shutil
import sys

# Bảng phiên âm IPA Anh-Mỹ (General American) cho trọn bộ 186 cụm còn lại
EXAMPLE_IPA_MAP = {
    "pv_ask_for": "/ʃi æskt fɔːr help/",
    "pv_ask_out": "/hi æskt hɜːr aʊt tu ˈdɪnər/",
    "pv_back_up": "/pliːz bæk ʌp jʊr faɪlz/",
    "pv_blow_out": "/hi bluː aʊt ðə ˈkændlz/",
    "pv_blow_up": "/ðə bəˈluːn bluː ʌp ˈkwɪkli/",
    "pv_break_down": "/maɪ kɑːr broʊk daʊn ɑːn ðə weɪ/",
    "pv_break_in": "/ˈsʌmwʌn broʊk ɪn læst naɪt/",
    "pv_break_up": "/ðeɪ broʊk ʌp læst jɪr/",
    "pv_bring_back": "/kæn ju brɪŋ bæk maɪ bʊk təˈmɔːroʊ/",
    "pv_bring_in": "/ðeɪ brɔːt ɪn nuː ruːlz/",
    "pv_bring_out": "/ðə ˈkʌmpəni brɔːt aʊt ə nuː foʊn/",
    "pv_bring_up": "/ʃi brɔːt ʌp æn ˈɪntrəstɪŋ ˈtɑːpɪk/",
    "pv_call_in": "/ðə ˈmænɪdʒər kɔːld ɪn ðə stæf/",
    "pv_call_off": "/ðeɪ kɔːld ɔːf ðə ˈmiːtɪŋ/",
    "pv_call_out": "/ʃi kɔːld aʊt fɔːr help/",
    "pv_call_up": "/aɪ wɪl kɔːl ju ʌp ˈleɪtər/",
    "pv_carry_on": "/pliːz ˈkæri ɑːn wɪð jʊr wɜːrk/",
    "pv_catch_on": "/ɪt tʊk mi ə waɪl tu kætʃ ɑːn/",
    "pv_catch_up": "/aɪ niːd tu kætʃ ʌp wɪð maɪ ˈhoʊmwɜːrk/",
    "pv_check_back": "/aɪl tʃek bæk ˈleɪtər/",
    "pv_check_in": "/wi tʃekt ɪn æt ðə hoʊˈtel æt θriː piː em/",
    "pv_check_out": "/ðeɪ tʃekt aʊt ðɪs ˈmɔːrnɪŋ/",
    "pv_check_up_on": "/ðə ˈdɑːktər tʃekt ʌp ɑːn ðə ˈpeɪʃnt/",
    "pv_clean_up": "/wi niːd tu kliːn ʌp ðɪs mes/",
    "pv_come_along": "/wi ɪnˈvaɪtɪd hɜːr tu kʌm əˈlɔːŋ/",
    "pv_come_back": "/ʃi keɪm bæk frʌm wɜːrk æt faɪv piː em/",
    "pv_come_down": "/ˈpraɪsɪz keɪm daʊn læst wiːk/",
    "pv_come_from": "/ʃi kʌmz frʌm ˌvjetˈnɑːm/",
    "pv_come_in": "/pliːz kʌm ɪn ænd sɪt daʊn/",
    "pv_come_out": "/ðə nuː bʊk keɪm aʊt læst wiːk/",
    "pv_come_over": "/duː ju wɑːnt tu kʌm ˈoʊvər təˈnaɪt/",
    "pv_come_up_with": "/ʃi keɪm ʌp wɪð ə ɡreɪt aɪˈdiːə/",
    "pv_cut_back": "/ðə ˈkʌmpəni kʌt bæk ɑːn ɪkˈspensɪz/",
    "pv_cut_off": "/ðə foʊn laɪn wəz kʌt ɔːf/",
    "pv_cut_out": "/aɪ kʌt aʊt ˈʃʊɡər læst mʌnθ/",
    "pv_dress_up": "/ʃi drest ʌp fɔːr ðə ˈpɑːrti/",
    "pv_drop_back": "/hi drɑːpt bæk ɪn ðə reɪs/",
    "pv_drop_by": "/aɪ wɪl drɑːp baɪ jʊr haʊs ˈleɪtər/",
    "pv_drop_off": "/aɪl drɑːp ju ɔːf æt ðə ˈsteɪʃn/",
    "pv_drop_out": "/hi drɑːpt aʊt əv skuːl/",
    "pv_fall_behind": "/ʃi fel bɪˈhaɪnd ɪn hɜːr ˈstʌdiz/",
    "pv_fall_down": "/hi fel daʊn ðə sterz/",
    "pv_figure_on": "/wi ˈfɪɡjər ɑːn ˈfɪnɪʃɪŋ suːn/",
    "pv_figure_out": "/aɪ kænt ˈfɪɡjər aʊt ðɪs ˈprɑːbləm/",
    "pv_fill_in": "/pliːz fɪl ɪn ðɪs fɔːrm/",
    "pv_fill_out": "/pliːz fɪl aʊt ðɪs ˌæplɪˈkeɪʃn/",
    "pv_fill_up": "/pliːz fɪl ʌp ðə ɡæs tæŋk/",
    "pv_find_out": "/aɪ faʊnd aʊt ði ˈænsər/",
    "pv_get_away": "/wi wɑːnt tu ɡet əˈweɪ ðɪs ˈwiːkend/",
    "pv_get_back": "/wʌt taɪm dɪd ju ɡet bæk læst naɪt/",
    "pv_get_down": "/ðə bæd nuːz ˈrɪəli ɡɑːt mi daʊn/",
    "pv_get_in": "/hi ɡɑːt ɪn ðə kɑːr ˈkwɪkli/",
    "pv_get_out": "/ʃi ɡɑːt aʊt əv ðə ˈtæksi/",
    "pv_get_through": "/ʃi ɡɑːt θruː ðə ˈdɪfɪkəlt ɪɡˈzæm/",
    "pv_give_away": "/ðer ˈɡɪvɪŋ əˈweɪ friː ˈsæmplz/",
    "pv_give_back": "/pliːz ɡɪv mi bæk maɪ bʊk/",
    "pv_give_in": "/hi ˈfaɪnəli ɡeɪv ɪn tu ðer dɪˈmændz/",
    "pv_give_off": "/ðə ˈflaʊərz ɡɪv ɔːf ə swiːt smel/",
    "pv_give_out": "/ðeɪ ɡeɪv aʊt friː ˈtɪkɪts/",
    "pv_go_ahead": "/ju kæn ɡoʊ əˈhed wɪð ðə plæn/",
    "pv_go_away": "/wɪr ˈɡoʊɪŋ əˈweɪ fɔːr ðə ˈwiːkend/",
    "pv_go_back": "/aɪ wɑːnt tu ɡoʊ bæk tu maɪ ˈhoʊmtaʊn/",
    "pv_go_back_on": "/hi went bæk ɑːn hɪz ˈprɑːmɪs/",
    "pv_go_in": "/lets ɡoʊ ɪn ænd hæv ə lʊk/",
    "pv_go_on": "/pliːz ɡoʊ ɑːn wɪð jʊr ˈstɔːri/",
    "pv_go_out": "/wi ɡoʊ aʊt fɔːr ˈdɪnər ˈevri ˈfraɪdeɪ/",
    "pv_go_over": "/lets ɡoʊ ˈoʊvər ði ˈænsərz/",
    "pv_go_through": "/ʃi went θruː ə ˈdɪfɪkəlt taɪm/",
    "pv_grow_up": "/aɪ ɡruː ʌp ɪn ə smɔːl taʊn/",
    "pv_hang_on": "/hæŋ ɑːn aɪl bi raɪt ðer/",
    "pv_hang_up": "/ʃi hʌŋ ʌp ðə foʊn ˈæŋɡrəli/",
    "pv_hold_back": "/ʃi held bæk hɜːr tɪrz/",
    "pv_hold_on": "/pliːz hoʊld ɑːn ə ˈmoʊmənt/",
    "pv_hold_out": "/ðə tiːm held aʊt ənˈtɪl ði end/",
    "pv_hold_up": "/hoʊld ʌp jʊr hænd pliːz/",
    "pv_hurry_back": "/ˈhɜːri bæk aɪl mɪs ju/",
    "pv_hurry_up": "/ˈhɜːri ʌp ɔːr wiːl bi leɪt/",
    "pv_join_in": "/kæn aɪ dʒɔɪn ɪn ðə ɡeɪm/",
    "pv_keep_away": "/kiːp əˈweɪ frʌm ðə ˈfaɪər/",
    "pv_keep_on": "/kiːp ɑːn ˈstʌdiɪŋ ˈevri deɪ/",
    "pv_keep_out": "/kiːp aʊt əv ðə kənˈstrʌkʃn ˈeriə/",
    "pv_keep_up": "/hi traɪz tu kiːp ʌp wɪð ðə nuːz/",
    "pv_kick_off": "/ðə ɡeɪm kɪks ɔːf æt θriː piː em/",
    "pv_lay_off": "/ðə ˈkʌmpəni leɪd ɔːf ˈfɪfti ˈwɜːrkərz/",
    "pv_let_down": "/doʊnt let mi daʊn/",
    "pv_let_in": "/hi let mi ɪn wɪˈðaʊt ˈnɑːkɪŋ/",
    "pv_listen_to": "/wi ˈlɪsnd tu ˈmjuːzɪk læst naɪt/",
    "pv_log_in": "/ju niːd tu lɔːɡ ɪn tu siː ðə faɪl/",
    "pv_log_out": "/doʊnt fərˈɡet tu lɔːɡ aʊt/",
    "pv_look_after": "/ʃi lʊks ˈæftər hɜːr ˈlɪtl ˈbrʌðər/",
    "pv_look_around": "/wi lʊkt əˈraʊnd ðə ˈmɑːrkɪt/",
    "pv_look_at": "/lʊk æt ðɪs ˈpɪktʃər/",
    "pv_look_back": "/doʊnt lʊk bæk dʒʌst muːv ɑːn/",
    "pv_look_for": "/aɪm ˈlʊkɪŋ fɔːr maɪ kiːz/",
    "pv_look_forward_to": "/aɪ lʊk ˈfɔːrwərd tu ðə ˈwiːkend/",
    "pv_look_out": "/lʊk aʊt ðerz ə kɑːr/",
    "pv_make_off": "/ðə θiːf meɪd ɔːf ˈkwɪkli/",
    "pv_make_out": "/aɪ kænt meɪk aʊt wʌt hiːz ˈseɪɪŋ/",
    "pv_make_up": "/hi meɪd ʌp ə ˈstɔːri/",
    "pv_make_up_for": "/ʃi meɪd ʌp fɔːr ˈbiːɪŋ leɪt/",
    "pv_move_in": "/ðeɪ muːvd ɪn læst ˈwiːkend/",
    "pv_move_out": "/hi muːvd aʊt ˈæftər ˌɡrædʒuˈeɪʃn/",
    "pv_pass_away": "/hɪz ˈɡrænfɑːðər pæst əˈweɪ læst jɪr/",
    "pv_pass_by": "/aɪ sɔː hɜːr pæs baɪ ðə ˈwɪndoʊ/",
    "pv_pass_out": "/hi pæst aʊt frʌm ðə hiːt/",
    "pv_pay_back": "/aɪ wɪl peɪ bæk ðə ˈmʌni təˈmɔːroʊ/",
    "pv_pick_out": "/ʃi pɪkt aʊt ə red dres/",
    "pv_pick_up": "/hi pɪkt ʌp ðə foʊn/",
    "pv_point_out": "/hi ˈpɔɪntɪd aʊt ðə mɪˈsteɪk/",
    "pv_put_away": "/pliːz pʊt əˈweɪ jʊr tɔɪz/",
    "pv_put_down": "/ʃi pʊt daʊn hɜːr bæɡ ɑːn ðə tʃer/",
    "pv_put_off": "/ðeɪ pʊt ɔːf ðə ˈmiːtɪŋ ənˈtɪl ˈmʌndeɪ/",
    "pv_put_on": "/hi pʊt ɑːn hɪz ˈdʒækɪt ænd left/",
    "pv_put_up": "/ðeɪ pʊt ʌp ə tent/",
    "pv_run_away": "/ðə dɔːɡ ræn əˈweɪ frʌm hoʊm/",
    "pv_run_out_of": "/wi ræn aʊt əv mɪlk ðɪs ˈmɔːrnɪŋ/",
    "pv_set_off": "/wi set ɔːf ˈɜːrli ɪn ðə ˈmɔːrnɪŋ/",
    "pv_set_out": "/ðeɪ set aʊt ˈɜːrli ɪn ðə ˈmɔːrnɪŋ/",
    "pv_set_up": "/ʃi set ʌp hɜːr nuː ˈlæptɑːp/",
    "pv_show_off": "/hi lʌvz tu ʃoʊ ɔːf hɪz kɑːr/",
    "pv_show_up": "/hi ˈdɪdnt ʃoʊ ʌp tu ðə ˈmiːtɪŋ/",
    "pv_shut_down": "/aɪ ʃʌt daʊn maɪ kəmˈpjuːtər æt ten/",
    "pv_sit_down": "/ðə ˈtiːtʃər æskt ʌs tu sɪt daʊn/",
    "pv_slow_down": "/sloʊ daʊn jʊr ˈdraɪvɪŋ tuː fæst/",
    "pv_speak_up": "/pliːz spiːk ʌp aɪ kænt hɪr ju/",
    "pv_stand_up": "/pliːz stænd ʌp wen ðə ˈtiːtʃər kʌmz ɪn/",
    "pv_switch_off": "/pliːz swɪtʃ ɔːf ðə laɪts/",
    "pv_take_apart": "/hi tʊk əˈpɑːrt ðə məˈʃiːn tu fɪks ɪt/",
    "pv_take_away": "/kæn aɪ teɪk əˈweɪ ðɪs ˈkɔːfi/",
    "pv_take_back": "/aɪ teɪk bæk wʌt aɪ sed/",
    "pv_take_off": "/ʃi tʊk ɔːf hɜːr ʃuːz bɪˈfɔːr ˈentərɪŋ/",
    "pv_take_on": "/ʃi tʊk ɑːn ˈekstrə wɜːrk læst wiːk/",
    "pv_take_out": "/ʃi tʊk aʊt hɜːr ˈnoʊtbʊk/",
    "pv_throw_away": "/doʊnt θroʊ əˈweɪ ðæt ˈpeɪpər/",
    "pv_try_on": "/aɪ wɑːnt tu traɪ ɑːn ðɪs dres/",
    "pv_turn_around": "/hi tɜːrnd əˈraʊnd wen aɪ kɔːld hɪm/",
    "pv_turn_down": "/tɜːrn daʊn ðə ˈmjuːzɪk pliːz/",
    "pv_turn_up": "/hi tɜːrnd ʌp leɪt fɔːr ðə ˈpɑːrti/",
    "pv_work_out": "/ˈevriθɪŋ wɜːrkt aʊt wel/",
    "pv_add_up": "/pliːz æd ʌp ðiːz ˈnʌmbərz/",
    "pv_break_into": "/ˈsʌmwʌn broʊk ˈɪntuː maɪ kɑːr læst naɪt/",
    "pv_cheer_up": "/tʃɪr ʌp ˈevriθɪŋ wɪl bi faɪn/",
    "pv_clear_up": "/lets klɪr ʌp ðə ˈkɪtʃɪn ˈæftər ˈdɪnər/",
    "pv_come_across": "/aɪ keɪm əˈkrɔːs æn oʊld ˈfoʊtoʊ əv ʌs/",
    "pv_cut_down": "/aɪm ˈtraɪɪŋ tu kʌt daʊn ɑːn ˈkɔːfi/",
    "pv_cut_up": "/ʃi kʌt ʌp ðə ˈvedʒtəblz fɔːr suːp/",
    "pv_deal_with": "/aɪ hæv tu diːl wɪð ðɪs ˈprɑːbləm təˈdeɪ/",
    "pv_depend_on": "/ɪt dɪˈpendz ɑːn ðə ˈweðər təˈmɔːroʊ/",
    "pv_end_up": "/wi ˈendɪd ʌp ˈsteɪɪŋ hoʊm ɔːl deɪ/",
    "pv_get_along": "/aɪ ɡet əˈlɔːŋ wel wɪð maɪ ˈkoʊwɜːrkərz/",
    "pv_get_over": "/ɪt tʊk hɜːr wiːks tu ɡet ˈoʊvər ðə fluː/",
    "pv_get_rid_of": "/aɪ wɑːnt tu ɡet rɪd əv ðiːz oʊld kloʊðz/",
    "pv_go_down": "/ɡæs ˈpraɪsɪz went daʊn ðɪs wiːk/",
    "pv_go_off": "/maɪ əˈlɑːrm went ɔːf æt sɪks eɪ em/",
    "pv_hand_in": "/pliːz hænd ɪn jʊr rɪˈpɔːrt baɪ ˈfraɪdeɪ/",
    "pv_hand_out": "/ðə ˈtiːtʃər ˈhændɪd aʊt ðə ˈwɜːrkʃiːts/",
    "pv_help_out": "/θæŋks fɔːr ˈhelpɪŋ mi aʊt təˈdeɪ/",
    "pv_look_into": "/wi wɪl lʊk ˈɪntuː ði ˈɪʃuː raɪt əˈweɪ/",
    "pv_move_on": "/lets muːv ɑːn tu ðə nekst ˈlesn/",
    "pv_put_back": "/pliːz pʊt ðə bʊk bæk ɑːn ðə ʃelf/",
    "pv_put_out": "/ˈfaɪərfaɪtərz ˈkwɪkli pʊt aʊt ðə ˈfaɪər/",
    "pv_put_together": "/wi pʊt təˈɡeðər ðə nuː desk ɪn æn ˈaʊər/",
    "pv_put_up_with": "/aɪ kænt pʊt ʌp wɪð ðɪs nɔɪz ˌeniˈmɔːr/",
    "pv_rely_on": "/ju kæn ˈɔːlweɪz rɪˈlaɪ ɑːn mi/",
    "pv_run_into": "/aɪ ræn ˈɪntuː maɪ oʊld ˈtiːtʃər æt ðə mɔːl/",
    "pv_share_with": "/kæn ju ʃer jʊr noʊts wɪð mi/",
    "pv_sort_out": "/doʊnt ˈwɜːri wiːl sɔːrt aʊt ðə ˈprɑːbləm/",
    "pv_stay_away": "/steɪ əˈweɪ frʌm ðæt ˈbroʊkən ɡlæs/",
    "pv_stay_in": "/aɪm ˈtaɪərd soʊ aɪl steɪ ɪn təˈnaɪt/",
    "pv_stay_out": "/doʊnt steɪ aʊt tuː leɪt təˈnaɪt/",
    "pv_stop_by": "/fiːl friː tu stɑːp baɪ ˈenitaɪm/",
    "pv_take_care_of": "/pliːz teɪk ker əv jʊrˈself/",
    "pv_take_down": "/let mi teɪk daʊn jʊr foʊn ˈnʌmbər/",
    "pv_take_part_in": "/ˈmeni ˈstuːdnts tʊk pɑːrt ɪn ðə ˈkɑːntest/",
    "pv_take_place": "/ðə ˈmiːtɪŋ wɪl teɪk pleɪs æt naɪn eɪ em/",
    "pv_take_up": "/ʃi dɪˈsaɪdɪd tu teɪk ʌp ˈjoʊɡə/",
    "pv_talk_about": "/wʌt ɑːr ju ˈtɔːkɪŋ əˈbaʊt/",
    "pv_think_about": "/aɪl θɪŋk əˈbaʊt jʊr ˈɔːfər/",
    "pv_think_of": "/wʌt duː ju θɪŋk əv ðɪs ˈmuːvi/",
    "pv_turn_back": "/ðə roʊd wəz kloʊzd soʊ wi hæd tu tɜːrn bæk/",
    "pv_turn_in": "/doʊnt fərˈɡet tu tɜːrn ɪn jʊr ˈhoʊmwɜːrk/",
    "pv_turn_out": "/ɪt tɜːrnd aʊt tu bi ə ɡreɪt deɪ/",
    "pv_use_up": "/huː juːzd ʌp ɔːl ðə hɑːt ˈwɔːtər/",
    "pv_warm_up": "/ˈɔːlweɪz wɔːrm ʌp bɪˈfɔːr ˈrʌnɪŋ/",
    "pv_watch_out": "/wɑːtʃ aʊt ðə flɔːr ɪz wet/",
    "pv_work_on": "/aɪm ˈwɜːrkɪŋ ɑːn maɪ ˈɪŋɡlɪʃ prəˌnʌnsiˈeɪʃn/",
}


def insert_example_ipa(item: dict, ipa_value: str) -> dict:
    """Chèn `exampleIpa` ngay sau trường `example` để giữ bố cục đẹp, đồng bộ."""
    new_item = {}
    inserted = False
    for k, v in item.items():
        if k == "exampleIpa":
            continue
        new_item[k] = v
        if k == "example":
            new_item["exampleIpa"] = ipa_value
            inserted = True
    if not inserted:
        new_item["exampleIpa"] = ipa_value
    return new_item


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Tự động bổ sung exampleIpa cho data/phrasal_verbs.js"
    )
    parser.add_argument(
        "--file",
        default=os.path.join("data", "phrasal_verbs.js"),
        help="Đường dẫn tới file phrasal_verbs.js (mặc định: data/phrasal_verbs.js)",
    )
    parser.add_argument(
        "--overwrite",
        action="store_true",
        help="Ghi đè cả những mục đã có exampleIpa (mặc định: giữ nguyên các mục đã có)",
    )
    args = parser.parse_args()

    target_path = args.file
    if not os.path.isfile(target_path):
        print(f"[LỖI] Không tìm thấy file: {target_path}")
        print("Hãy chạy lệnh từ thư mục gốc dự án (nơi có thư mục data/).")
        return 1

    with open(target_path, "r", encoding="utf-8") as f:
        content = f.read()

    marker = "window.VA_PHRASAL_VERBS = ["
    marker_idx = content.find(marker)
    if marker_idx == -1:
        print("[LỖI] Không tìm thấy khai báo `window.VA_PHRASAL_VERBS = [` trong file.")
        return 1

    arr_start = content.find("[", marker_idx)
    arr_end = content.find("\n];", arr_start)
    if arr_end == -1:
        arr_end = content.find("\r\n];", arr_start)
        if arr_end == -1:
            print("[LỖI] Không tìm thấy dấu đóng mảng `];` hợp lệ.")
            return 1
        arr_end += 3  # bao gồm ']'
        after_bracket_idx = arr_end + 1  # sau ';'
    else:
        arr_end += 2  # bao gồm ']'
        after_bracket_idx = arr_end + 1  # sau ';'

    prefix = content[:arr_start]
    arr_raw = content[arr_start:arr_end]
    suffix = content[arr_end:]  # bắt đầu từ ';' trở về cuối file

    try:
        items = json.loads(arr_raw)
    except json.JSONDecodeError as exc:
        print(f"[LỖI] Không đọc được JSON trong {target_path}: {exc}")
        print("Mẹo: kiểm tra xem lúc thêm tay Tuần 2 có bị thiếu dấu phẩy `,` ở dòng nào không.")
        return 1

    # Tự động sửa số lượng trong dòng chú thích đầu file (153 -> tổng thực tế 200)
    prefix = prefix.replace(
        "Tổng số cụm: 153 cụm động từ thiết yếu",
        f"Tổng số cụm: {len(items)} cụm động từ thiết yếu",
    )

    # Tạo bản sao lưu an toàn trước khi ghi
    backup_path = target_path + ".bak"
    shutil.copy2(target_path, backup_path)

    added_count = 0
    overwritten_count = 0
    skipped_existing = 0
    missing_ids = []
    updated_items = []

    for item in items:
        pv_id = item.get("id", "")
        has_existing = bool(str(item.get("exampleIpa", "")).strip())
        mapped_ipa = EXAMPLE_IPA_MAP.get(pv_id)

        if has_existing and not args.overwrite:
            skipped_existing += 1
            updated_items.append(item)
        elif mapped_ipa:
            if has_existing:
                overwritten_count += 1
            else:
                added_count += 1
            updated_items.append(insert_example_ipa(item, mapped_ipa))
        else:
            if not has_existing:
                missing_ids.append(pv_id)
            updated_items.append(item)

    formatted_arr = json.dumps(updated_items, ensure_ascii=False, indent=4)
    new_content = prefix + formatted_arr + suffix

    with open(target_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(new_content)

    total_with_ipa = sum(1 for x in updated_items if str(x.get("exampleIpa", "")).strip())
    print("==========================================")
    print("HOÀN TẤT CẬP NHẬT exampleIpa CHO PHRASAL VERBS")
    print("==========================================")
    print(f"- File đã cập nhật  : {target_path}")
    print(f"- Bản sao lưu       : {backup_path}")
    print(f"- Đã có sẵn (giữ)   : {skipped_existing} cụm")
    print(f"- Vừa điền mới      : {added_count} cụm")
    if overwritten_count:
        print(f"- Đã ghi đè lại     : {overwritten_count} cụm")
    print(f"- Tổng phủ IPA      : {total_with_ipa}/{len(updated_items)} cụm")
    if missing_ids:
        print(f"[CẢNH BÁO] Chưa có trong bảng IPA: {', '.join(missing_ids)}")
    else:
        print("[OK] Đã đủ 100% phiên âm câu mẫu (exampleIpa) cho toàn bộ kho Phrasal Verbs!")
    return 0


if __name__ == "__main__":
    sys.exit(main())
