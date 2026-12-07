# Chỉ thêm file mới hoặc ghi đè file thay đổi lên Cloudflare R2
rclone copy ./audio r2:vietanh-audio/audio `
  --transfers 16 `
  --checkers 16 `
  --header-upload "Cache-Control: public, max-age=31536000, immutable" `
  --progress