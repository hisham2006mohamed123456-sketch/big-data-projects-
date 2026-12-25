cd "$(dirname "$0")"
pip install -q pyspark ipykernel nbconvert
python -m nbconvert --to html --execute --ExecutePreprocessor.kernel_name=python3 Task3_Spark/Students_Analysis.ipynb --output-dir /tmp/spark --output index && python -m http.server 8000 -d /tmp/spark
