import { StyleSheet } from 'react-native';
import Colors from '../Color';

const gcss = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  F_1: { flex: 1 },
  F_1_B_LW: { flex: 1, backgroundColor: Colors?.lite_White },
  F_1_B_W: { flex: 1, backgroundColor: 'white' },
  C_App_FW_600: { color: Colors?.AppLogoText, fontWeight: '600' },
  FS_20_MB_20_FW_B: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
  FS_25_MB_20_FW_B: { fontSize: 25, fontWeight: 'bold', marginBottom: 20 },
  FS_16_FW_600: { fontSize: 16, fontWeight: '600' },
  FS_16_FW_600_C_LG: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors?.lite_gray,
  },

  // flex
  AL_C: { alignItems: 'center' },
  F_1_JS_C: { flex: 1, justifyContent: 'center' },
  F_1_JS_FE: { flex: 1, justifyContent: 'flex-end' },
  AI_FE: { alignItems: 'flex-end' },
  FL_R: { flexDirection: 'row' },
  FD_R_AI_C: { flexDirection: 'row', alignItems: 'center' },
  FD_R_JS_C: { flexDirection: 'row', justifyContent: 'center' },
  FD_R_JS_SB: { flexDirection: 'row', justifyContent: 'space-between' },
  FD_R_JS_SA: { flexDirection: 'row', justifyContent: 'space-around' },
  FD_R_JS_SE: { flexDirection: 'row', justifyContent: 'space-evenly' },

  // margin
  M_10: { margin: 10 },
  M_12: { margin: 12 },
  MV_25: { marginVertical: 25 },
  MV_20: { marginVertical: 20 },
  MH_12: { marginHorizontal: 12 },
  MH_20: { marginHorizontal: 20 },
  MT_20: { marginTop: 20 },
  MR_20: { marginRight: 20 },
  MB_10: { marginBottom: 10 },

  // Color
  C_LG: { color: Colors?.lite_gray },
  C_W: { color: Colors?.TextWhite },
  C_MG:{ color: Colors?.Mid_gray },

  //fontSize
  FS_10_C_LG: { fontSize: 10, color: Colors?.lite_gray },
  FS_12_C_W: { fontSize: 12, color: Colors?.TextWhite },
  FS_14_C_LG: { fontSize: 14, color: Colors?.lite_gray },
  FS_16_C_LG: { fontSize: 16, color: Colors?.lite_gray },
  FS_16_PB_10: { fontSize: 16, paddingBottom: 10 },

  FS_17_PB_10: { fontSize: 17, paddingBottom: 10 },
  FS_18_PB_10: { fontSize: 18, paddingBottom: 10 },
  FS_16_FW_B: { fontSize: 16, fontWeight: 'bold' },
  FW_600_C_W: { color: Colors?.TextWhite, fontWeight: '600' },
  FS_16_FW_B_C_W: {
    fontSize: 18,
    color: Colors?.TextWhite,
    fontWeight: 'bold',
  },
  FS_16_FW_B_C_LG: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors?.lite_gray,
  },
  FS_20_FW_600: { fontSize: 20, fontWeight: '600' },
  FS_18_FW_600: { fontSize: 18, fontWeight: '600' },
  FS_15_FW_600: { fontSize: 15, fontWeight: '600' },

  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
  },
  TA_C_FS_18_FW_600: { textAlign: 'center', fontSize: 18, fontWeight: '600' },
  InputFiled: {
    height: 40,
    borderWidth: 1,
    borderColor: Colors?.BorderC,
    padding: 10,
    borderRadius: 5,
    marginTop: 5,
  },
});

export default gcss;
