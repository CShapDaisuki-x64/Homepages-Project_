$text = Get-Content -Path ".\version.txt" -Encoding UTF8
npm run build
git add -A
if($null -eq $Args[0]){
	git commit -m "$text"
}
else{
	git commit -m "$text`n$($Args[0])"
}
git push
npx wrangler deploy